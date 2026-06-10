import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  ActivityIndicator, useColorScheme, ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const { login, loading, error } = useAuth();
  const isDark = useColorScheme() === 'dark';
  const s = isDark ? dark : light;

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) return;
    await login(username.trim(), password.trim());
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, s.bg]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Logo area */}
        <View style={styles.logoArea}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🍜</Text>
          </View>
          <Text style={[styles.appName, s.text]}>KantinKu</Text>
          <Text style={[styles.tagline, s.subtext]}>Pesan makanan kantin, mudah & cepat</Text>
        </View>

        {/* Card */}
        <View style={[styles.card, s.card]}>
          <Text style={[styles.loginTitle, s.text]}>Masuk ke Akun</Text>
          <Text style={[styles.loginSub, s.subtext]}>
            Gunakan akun FakeStore Anda
          </Text>

          <View style={styles.fieldWrap}>
            <Text style={[styles.label, s.subtext]}>Username</Text>
            <TextInput
              style={[styles.input, s.input]}
              placeholder="cth: mor_2314"
              placeholderTextColor={isDark ? '#555' : '#BDBDBD'}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.fieldWrap}>
            <Text style={[styles.label, s.subtext]}>Password</Text>
            <View style={[styles.input, s.input, styles.passRow]}>
              <TextInput
                style={[styles.passInput, s.text]}
                placeholder="Password"
                placeholderTextColor={isDark ? '#555' : '#BDBDBD'}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPass}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                <Text style={{ color: '#FF6B35', fontSize: 13, fontWeight: '600' }}>
                  {showPass ? 'Sembunyikan' : 'Tampilkan'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>⚠️ {error}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading
              ? <ActivityIndicator color="#FFF" />
              : <Text style={styles.btnText}>Masuk Sekarang</Text>
            }
          </TouchableOpacity>

          <View style={[styles.hintBox, s.hint]}>
            <Text style={[styles.hintTitle, s.subtext]}>💡 Contoh akun demo:</Text>
            <Text style={[styles.hintRow, s.subtext]}>Username: <Text style={{ color: '#FF6B35', fontWeight: '700' }}>mor_2314</Text></Text>
            <Text style={[styles.hintRow, s.subtext]}>Password: <Text style={{ color: '#FF6B35', fontWeight: '700' }}>83r5^_</Text></Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  logoArea: { alignItems: 'center', marginBottom: 32 },
  logoCircle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#FF6B35', alignItems: 'center', justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#FF6B35', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35, shadowRadius: 16, elevation: 8,
  },
  logoEmoji: { fontSize: 38 },
  appName: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  tagline: { fontSize: 14, marginTop: 4 },
  card: {
    borderRadius: 24, padding: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 20, elevation: 5,
  },
  loginTitle: { fontSize: 20, fontWeight: '800', marginBottom: 4 },
  loginSub: { fontSize: 13, marginBottom: 20 },
  fieldWrap: { marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '700', marginBottom: 7, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: {
    borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 15, borderWidth: 1.5,
  },
  passRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 0 },
  passInput: { flex: 1, fontSize: 15, paddingVertical: 14 },
  errorBox: {
    backgroundColor: '#FFF0EE', borderRadius: 12, padding: 12,
    marginBottom: 14, borderWidth: 1, borderColor: '#FFCDC4',
  },
  errorText: { color: '#D94F1A', fontSize: 13, fontWeight: '600' },
  btn: {
    backgroundColor: '#FF6B35', borderRadius: 16, paddingVertical: 17,
    alignItems: 'center', marginTop: 4,
    shadowColor: '#FF6B35', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35, shadowRadius: 12, elevation: 6,
  },
  btnDisabled: { opacity: 0.65 },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },
  hintBox: { borderRadius: 14, padding: 14, marginTop: 20 },
  hintTitle: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  hintRow: { fontSize: 13, marginBottom: 2 },
});

const light = StyleSheet.create({
  bg: { backgroundColor: '#F5F5F0' },
  text: { color: '#1A1A2E' },
  subtext: { color: '#7B7B8D' },
  card: { backgroundColor: '#FFFFFF' },
  input: { backgroundColor: '#F8F8F8', borderColor: '#EBEBEB', color: '#1A1A2E' },
  hint: { backgroundColor: '#FFF8F5' },
});

const dark = StyleSheet.create({
  bg: { backgroundColor: '#0F0F1A' },
  text: { color: '#FFFFFF' },
  subtext: { color: '#9090A8' },
  card: { backgroundColor: '#1A1A2E' },
  input: { backgroundColor: '#252535', borderColor: '#333350', color: '#FFFFFF' },
  hint: { backgroundColor: '#252535' },
});
