import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Restaurant } from '../types/restaurant';
import { RestaurantCard } from './RestaurantCard';

type Props = {
  items: Restaurant[];
  status: 'loading' | 'refreshing' | 'more' | 'idle';
  error: string;
  onRefresh: () => void;
  onLoadMore: () => void;
  onRetry: () => void;
  onSelect: (restaurant: Restaurant) => void;
};

export function RestaurantList({
  items,
  status,
  error,
  onRefresh,
  onLoadMore,
  onRetry,
  onSelect,
}: Props) {
  return (
    <FlatList
      data={items}
      keyExtractor={restaurant => String(restaurant.id)}
      renderItem={({ item }) =>
        <Pressable onPress={() => onSelect(item)}>
          <RestaurantCard item={item} />
        </Pressable>}
      onEndReached={onLoadMore}
      onEndReachedThreshold={0.4}
      refreshing={status === 'refreshing'}
      onRefresh={onRefresh}
      ListEmptyComponent={status === 'idle' && !error
        ? <Text style={styles.empty}>No restaurants match your search.</Text>
        : null}
      ListFooterComponent={
        status === 'loading' || status === 'more'
          ? <ActivityIndicator color="#176b43" style={styles.loading} />
          : error
            ? <View style={styles.error}>
                <Text style={styles.errorText}>{error}</Text>
                <Pressable accessibilityRole="button" style={styles.retry} onPress={onRetry}>
                  <Text style={styles.retryText}>Try again</Text>
                </Pressable>
              </View>
            : null}
    />
  );
}

const styles = StyleSheet.create({
  empty: { color: '#66736a', textAlign: 'center', margin: 32 },
  loading: { margin: 24 },
  error: { alignItems: 'center', margin: 24, padding: 20, backgroundColor: '#fff', borderRadius: 16 },
  errorText: { color: '#526057', textAlign: 'center', marginBottom: 14 },
  retry: { backgroundColor: '#176b43', borderRadius: 10, paddingHorizontal: 22, paddingVertical: 11 },
  retryText: { color: '#fff', fontWeight: '700' },
});
