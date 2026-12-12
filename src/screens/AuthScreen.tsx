import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { getApiErrorMessage } from '../utils/messages';

export function AuthScreen({ navigation, route }: any) {
  const { signIn } = useAuth();
  const [register, setRegister] = useState(false);
  const [fullName, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (register && !fullName.trim()) return setError('Enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email.');
    if (register ? password.length < 8 : !password) return setError(register ? 'Password needs 8+ characters.' : 'Enter your password.');
    setBusy(true);
    setError('');
    try {
      await signIn(register ? 'register' : 'login', { fullName, email: email.trim(), password });
      if (route.params?.returnTo) {
        navigation.reset({ index: 0, routes: [{ name: route.params.returnTo }] });
      } else navigation.goBack();
    } catch (e) {
      setError(getApiErrorMessage(e));
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.brand}>LocalBuka</Text>
        <Text style={styles.title}>{register ? 'Create your account' : 'Welcome back'}</Text>
        <Text style={styles.subtitle}>
          {register ? 'Join LocalBuka and start sharing your restaurant experiences.' : 'Log in to save reviews and join the conversation.'}
        </Text>
        {register && <TextInput style={styles.input} placeholder="Full name" value={fullName} onChangeText={setName} />}
        <TextInput style={styles.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
        {!!error && <Text style={styles.error}>{error}</Text>}
        <Pressable style={[styles.primary, busy && styles.disabled]} disabled={busy} onPress={submit}>
          <Text style={styles.primaryText}>{busy ? 'Please wait…' : register ? 'Create account' : 'Log in'}</Text>
        </Pressable>
        <Pressable style={styles.link} onPress={() => { setRegister(!register); setError(''); }}>
          <Text style={styles.linkText}>{register ? 'Already have an account? Log in' : 'New to LocalBuka? Create an account'}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, backgroundColor: '#f5f7f2', justifyContent: 'center', padding: 20 },
  card: { width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: '#fff', borderRadius: 18, padding: 24 },
  brand: { color: '#147a42', fontSize: 20, fontWeight: '800', marginBottom: 26 },
  title: { color: '#14251b', fontSize: 30, fontWeight: '800' },
  subtitle: { color: '#5b685f', fontSize: 16, lineHeight: 23, marginTop: 8, marginBottom: 24 },
  input: { borderWidth: 1, borderColor: '#d5ddd7', borderRadius: 10, padding: 14, marginBottom: 12, backgroundColor: '#fff' },
  error: { color: '#b42318', marginBottom: 12 },
  primary: { backgroundColor: '#147a42', borderRadius: 10, paddingVertical: 15, alignItems: 'center' },
  disabled: { opacity: 0.65 },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  link: { paddingVertical: 16, alignItems: 'center' },
  linkText: { color: '#147a42', fontWeight: '700' },
});
