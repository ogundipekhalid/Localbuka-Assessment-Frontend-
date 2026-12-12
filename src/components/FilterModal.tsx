import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Filters, getPriceTierRange, noFilters } from '../types/restaurant';
import { Chip } from './Chip';

const cuisines = ['Nigerian', 'Swallow', 'Suya and Grill', 'Jollof', 'Pepper Soup', 'Continental', 'Desserts'];
const diets = ['Halal', 'Vegetarian', 'Vegan', 'Gluten-free'];
type Props = { visible: boolean; filters: Filters; onChange: (f: Filters) => void; onClose: () => void };

export function FilterModal({ visible, filters: f, onChange, onClose }: Props) {
  const set = (patch: Partial<Filters>) => onChange({ ...f, ...patch });
  const group = (title: string, chips: React.ReactNode) => (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.chips}>{chips}</View>
    </View>
  );
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <SafeAreaProvider>
        <View style={styles.overlay}>
          <Pressable accessibilityLabel="Close filters" style={styles.backdrop} onPress={onClose} />
          <SafeAreaView style={styles.panel}>
            <View style={styles.header}>
              <View>
                <Text style={styles.title}>Filters</Text>
                <Text style={styles.subtitle}>Refine your restaurant search</Text>
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel="Close filters" onPress={onClose} style={styles.close}>
                <Text style={styles.closeText}>×</Text>
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={styles.content}>
              {group('Cuisine', cuisines.map(c => <Chip key={c} label={c} active={f.cuisine.includes(c)}
                onPress={() => set({ cuisine: f.cuisine.includes(c) ? f.cuisine.filter(x => x !== c) : [...f.cuisine, c] })} />))}
              {group('Price per person (estimate)', [1, 2, 3, 4].map(p => <Chip key={p} label={getPriceTierRange(p)} active={f.priceTier === p}
                onPress={() => set({ priceTier: f.priceTier === p ? undefined : p })} />))}
              {group('Minimum rating', [3, 3.5, 4, 4.5].map(r => <Chip key={r} label={`${r}+`} active={f.minRating === r}
                onPress={() => set({ minRating: f.minRating === r ? undefined : r })} />))}
              {group('Dietary', diets.map(d => <Chip key={d} label={d} active={f.dietary === d}
                onPress={() => set({ dietary: f.dietary === d ? undefined : d })} />))}
              {group('Availability', <Chip label="Open now" active={f.openNow} onPress={() => set({ openNow: !f.openNow })} />)}
            </ScrollView>
            <View style={styles.footer}>
              <Pressable accessibilityRole="button" style={styles.clearButton} onPress={() => onChange(noFilters)}>
                <Text style={styles.clearText}>Clear all</Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={styles.showButton} onPress={onClose}>
                <Text style={styles.showText}>Show results</Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </View>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, flexDirection: 'row', justifyContent: 'flex-end', backgroundColor: 'rgba(20, 33, 25, 0.38)' },
  backdrop: { ...StyleSheet.absoluteFillObject },
  panel: { flex: 1, width: '100%', maxWidth: 460, backgroundColor: '#f7f8f5', paddingHorizontal: 24 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 20, borderBottomWidth: 1, borderColor: '#e1e6df' },
  title: { color: '#17251d', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#66736a', marginTop: 3 },
  close: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#e9eee8', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#26392e', fontSize: 25, lineHeight: 28 },
  content: { paddingTop: 20, paddingBottom: 18 },
  group: { marginBottom: 20 },
  groupTitle: { color: '#27372d', fontSize: 15, fontWeight: '700', marginBottom: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  footer: { flexDirection: 'row', gap: 12, paddingVertical: 16, borderTopWidth: 1, borderColor: '#e1e6df' },
  clearButton: { flex: 1, minHeight: 48, borderWidth: 1, borderColor: '#b8c5ba', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  clearText: { color: '#25553b', fontWeight: '700' },
  showButton: { flex: 1.4, minHeight: 48, backgroundColor: '#176b43', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  showText: { color: '#fff', fontWeight: '800' },
});
