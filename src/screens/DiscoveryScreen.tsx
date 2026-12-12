import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useDebounce } from '../hooks/useDebounce';
import { useRestaurants } from '../hooks/useRestaurants';
import { Filters, getPriceTierRange, noFilters, Sort } from '../types/restaurant';
import { FilterModal } from '../components/FilterModal';
import { RestaurantList } from '../components/RestaurantList';
import { SearchHeader } from '../components/SearchHeader';

export function DiscoveryScreen({ navigation }: any) {
  const [text, setText] = useState('');
  const [filters, setFilters] = useState<Filters>(noFilters);
  const [sort, setSort] = useState<Sort>('Rating');
  const [open, setOpen] = useState(false);
  const { items, status, error, refresh, loadMore, retry } =
    useRestaurants(useDebounce(text.trim()), filters, sort);

  const activeFilters: { label: string; patch: Partial<Filters> }[] = [
    ...filters.cuisine.map(cuisine => ({
      label: cuisine,
      patch: { cuisine: filters.cuisine.filter(value => value !== cuisine) },
    })),
  ];
  if (filters.priceTier) activeFilters.push({ label: getPriceTierRange(filters.priceTier), patch: { priceTier: undefined } });
  if (filters.minRating) activeFilters.push({ label: `${filters.minRating}+ stars`, patch: { minRating: undefined } });
  if (filters.dietary) activeFilters.push({ label: filters.dietary, patch: { dietary: undefined } });
  if (filters.openNow) activeFilters.push({ label: 'Open now', patch: { openNow: false } });

  return (
    <View style={styles.page}>
      <View style={styles.content}>
        <View style={styles.intro}>
          <Text style={styles.heading}>Find your next favourite meal</Text>
          <Text style={styles.copy}>Search restaurants, compare prices, and discover what is open near you.</Text>
        </View>
        <SearchHeader
          text={text}
          sort={sort}
          activeFilters={activeFilters}
          onTextChange={setText}
          onSortChange={setSort}
          onFilterPress={() => setOpen(true)}
          onFilterRemove={patch => setFilters({ ...filters, ...patch })}
          onClearFilters={() => setFilters(noFilters)}
        />
        <RestaurantList
          items={items}
          status={status}
          error={error}
          onRefresh={refresh}
          onLoadMore={loadMore}
          onRetry={retry}
          onSelect={restaurant => navigation.navigate('Restaurant', { id: restaurant.id })}
        />
      </View>
      <FilterModal visible={open} filters={filters} onChange={setFilters} onClose={() => setOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f2f4ef' },
  content: { flex: 1, width: '100%', maxWidth: 1120, alignSelf: 'center' },
  intro: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 4 },
  heading: { color: '#17251d', fontSize: 24, fontWeight: '800' },
  copy: { color: '#66736a', fontSize: 15, marginTop: 5 },
});
