import { Pressable, StyleSheet, Text } from 'react-native';

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: !!active }}
      onPress={onPress} style={[s.chip, active && s.on]}>
      <Text style={active ? s.onText : undefined}>{label}</Text>
    </Pressable>
  );
}
const s = StyleSheet.create({
  chip: { borderWidth: 1, borderColor: '#d0d8d0', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, margin: 4, backgroundColor: '#fff' },
  on: { backgroundColor: '#176b43', borderColor: '#176b43' },
  onText: { color: '#fff' },
});
