import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Button, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Restaurant } from '../types/restaurant';
import { getApiErrorMessage } from '../utils/messages';
import { RestaurantCard } from '../components/RestaurantCard';

type Review = { id: number; author: string; rating: number; comment: string };

export function DetailScreen({ route, navigation }: any) {
  const url = `/api/restaurants/${route.params.id}`;
  const { session } = useAuth();
  const [restaurant, setRestaurant] = useState<Restaurant>();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [page, setPage] = useState(1);
  const [more, setMore] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (next: number) => {
    setLoadError('');
    try {
      const [r, list] = await Promise.all([
        api.get<Restaurant>(url), api.get<Review[]>(`${url}/reviews`, { params: { page: next } })]);
      setRestaurant(r.data);
      setReviews(old => next === 1 ? list.data
        : [...old, ...list.data.filter(n => !old.some(o => o.id === n.id))]);
      setPage(next);
      setMore(list.data.length === 20);
    } catch (e) {
      setLoadError(getApiErrorMessage(e));
    }
  }, [url]);
  useEffect(() => { load(1); }, [load]);

  const submit = async () => {
    if (!rating) return setError('Choose a star rating.');
    if (!comment.trim()) return setError('Write a comment.');
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post<Review>(`${url}/reviews`, { rating, comment: comment.trim() });
      setReviews(old => [data, ...old]);
      setRating(0);
      setComment('');
    } catch (e: any) {
      setError(e.response?.status === 401
        ? 'Your session expired. Log in again; your draft is saved here.'
        : getApiErrorMessage(e));
    }
    setBusy(false);
  };

  if (!restaurant) return loadError
    ? <View style={{ padding: 24 }}><Text>{loadError}</Text><Button title="Retry" onPress={() => load(1)} /></View>
    : <ActivityIndicator style={{ margin: 32 }} />;

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scrollContent}>
      <View style={styles.content}>
        <RestaurantCard item={restaurant} />
        <View style={styles.details}>
          <Text>{restaurant.description}</Text>
          <Text>Dietary: {restaurant.dietaryOptions.join(', ')}</Text>
          {session ? <>
            <View style={{ flexDirection: 'row' }}>
              {[1, 2, 3, 4, 5].map(n => (
                <Pressable key={n} accessibilityLabel={`${n} stars`} onPress={() => setRating(n)} style={{ padding: 6 }}>
                  <Text style={{ fontSize: 30, color: '#f59e0b' }}>{n <= rating ? '★' : '☆'}</Text>
                </Pressable>
              ))}
            </View>
            <TextInput multiline maxLength={1000} value={comment} onChangeText={setComment} placeholder="Your review"
              style={styles.reviewInput} />
            <Button title={busy ? 'Posting…' : 'Post review'} disabled={busy} onPress={submit} />
          </> : <Button title="Log in to review" onPress={() => navigation.navigate('Account')} />}
          {!!error && <Text style={{ color: '#b71c1c' }}>{error}</Text>}
          <Text style={{ fontWeight: '700', fontSize: 17 }}>Reviews</Text>
          {!reviews.length && !loadError && <Text>No reviews yet.</Text>}
          {reviews.map(r => <Text key={r.id}>{'★'.repeat(r.rating)} {r.author}{'\n'}{r.comment}</Text>)}
          {!!loadError && <Text>{loadError}</Text>}
          {(more || !!loadError) && <Button title={loadError ? 'Retry' : 'More reviews'}
            onPress={() => load(loadError ? page : page + 1)} />}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { alignItems: 'center', paddingBottom: 32 },
  content: { width: '100%', maxWidth: 920, paddingTop: 12, alignSelf: 'center' },
  details: { paddingHorizontal: 20, gap: 10 },
  reviewInput: { borderWidth: 1, borderColor: '#d5ddd7', borderRadius: 10, padding: 12, minHeight: 100, backgroundColor: '#fff' },
});
