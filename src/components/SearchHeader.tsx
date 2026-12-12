import { StyleSheet, TextInput, View } from 'react-native';
import { Filters, Sort } from '../types/restaurant';
import { Chip } from './Chip';

type ActiveFilter = {
  label: string;
  patch: Partial<Filters>;
};

type Props = {
  text: string;
  sort: Sort;
  activeFilters: ActiveFilter[];
  onTextChange: (value: string) => void;
  onSortChange: (value: Sort) => void;
  onFilterPress: () => void;
  onFilterRemove: (patch: Partial<Filters>) => void;
  onClearFilters: () => void;
};

const sorts: [Sort, string][] = [
  ['Rating', 'Top rated'],
  ['DeliveryTime', 'Fastest'],
  ['Price', 'Cheapest'],
];

export function SearchHeader({
  text,
  sort,
  activeFilters,
  onTextChange,
  onSortChange,
  onFilterPress,
  onFilterRemove,
  onClearFilters,
}: Props) {
  return (
    <>
      <TextInput
        value={text}
        onChangeText={onTextChange}
        maxLength={100}
        placeholder="Search name, cuisine, dish"
        style={styles.search}
      />
      <View style={styles.filters}>
        <Chip label="Filters" onPress={onFilterPress} />
        {sorts.map(([value, label]) =>
          <Chip key={value} label={label} active={sort === value} onPress={() => onSortChange(value)} />)}
        {activeFilters.map(filter =>
          <Chip
            key={filter.label}
            label={`${filter.label} ✕`}
            active
            onPress={() => onFilterRemove(filter.patch)}
          />)}
        {activeFilters.length > 0 && <Chip label="Clear all" onPress={onClearFilters} />}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  search: {
    borderWidth: 1,
    borderColor: '#d5ddd7',
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 6,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  filters: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, paddingBottom: 8 },
});
