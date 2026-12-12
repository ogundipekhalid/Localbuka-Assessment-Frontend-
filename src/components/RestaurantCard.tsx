import { Image, StyleSheet, Text, View } from 'react-native';
import { getPriceTierRange, Restaurant } from '../types/restaurant';

export function RestaurantCard({ item }: { item: Restaurant }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={[styles.status, item.isOpen ? styles.open : styles.closed]}>{item.isOpen ? 'Open' : 'Closed'}</Text>
        </View>
        <Text style={styles.cuisine}>{item.cuisines.join(', ')}</Text>
        <Text style={styles.meta}>★ {item.rating.toFixed(1)} · Est. {getPriceTierRange(item.priceTier)} per person · {item.deliveryTimeMinutes} min</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginVertical: 7, backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden' },
  image: { height: 170, backgroundColor: '#dfe7e1' },
  body: { padding: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  name: { color: '#14251b', fontSize: 18, fontWeight: '800', flexShrink: 1 },
  cuisine: { color: '#5b685f', marginTop: 5 },
  meta: { color: '#2f3d34', fontWeight: '600', marginTop: 8 },
  status: { borderRadius: 20, paddingHorizontal: 9, paddingVertical: 4, fontSize: 12, fontWeight: '800' },
  open: { backgroundColor: '#dcfce7', color: '#166534' },
  closed: { backgroundColor: '#fee2e2', color: '#991b1b' },
});
