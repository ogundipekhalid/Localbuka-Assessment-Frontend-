import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';

export function LandingScreen({ navigation }: any) {
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80' }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.brand}>LocalBuka</Text>
          <Text style={styles.title}>Good food, closer to you.</Text>
          <Text style={styles.subtitle}>
            Discover restaurants across Nigeria, find your favourite dishes, and share your dining experience.
          </Text>
          <Pressable style={styles.primary} onPress={() => navigation.navigate('Discover')}>
            <Text style={styles.primaryText}>Explore restaurants</Text>
          </Pressable>
          <Pressable style={styles.secondary} onPress={() => navigation.navigate('Account', { returnTo: 'Discover' })}>
            <Text style={styles.secondaryText}>Log in or create an account</Text>
          </Pressable>
        </View>
        <Text style={styles.footer}>Made for local food lovers in Nigeria</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(13, 28, 19, 0.72)',
    padding: 24,
  },
  content: { flex: 1, justifyContent: 'center', maxWidth: 620, width: '100%', alignSelf: 'center' },
  brand: { color: '#f9b949', fontSize: 22, fontWeight: '800', letterSpacing: 1, marginBottom: 24 },
  title: { color: '#fff', fontSize: 46, fontWeight: '800', lineHeight: 52 },
  subtitle: { color: '#f1f5f2', fontSize: 18, lineHeight: 27, marginTop: 18, marginBottom: 30 },
  primary: { backgroundColor: '#f9b949', borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  primaryText: { color: '#14251b', fontSize: 17, fontWeight: '800' },
  secondary: { borderWidth: 1, borderColor: '#fff', borderRadius: 12, paddingVertical: 15, alignItems: 'center', marginTop: 12 },
  secondaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  footer: { color: '#dce8df', textAlign: 'center', fontSize: 13 },
});
