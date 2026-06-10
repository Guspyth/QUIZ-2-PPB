import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  useColorScheme, Alert, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useCart } from '../context/CartContext';

function InfoRow({ icon, label, value, isDark }) {
  const s = isDark ? dark : light;
  return (
    <View style={[styles.infoRow, s.infoRow]}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.infoLabel, s.subtext]}>{label}</Text>
        <Text style={[styles.infoValue, s.text]}>{value || '-'}</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { orders } = useOrders();
  const { totalItems } = useCart();
  const isDark = useColorScheme() === 'dark';
  const s = isDark ? dark : light;

  const firstName = user?.name?.firstname || '';
  const lastName = user?.name?.lastname || '';
  const fullName = `${firstName} ${lastName}`.trim() || user?.username || 'User';
  const initials = fullName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  const handleLogout = () => {
    Alert.alert('Keluar', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={[styles.root, s.bg]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, s.text]}>Profil Saya</Text>
        </View>

        {/* Avatar & Name */}
        <View style={[styles.profileCard, s.card]}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.activeIndicator} />
          </View>
          <Text style={[styles.fullName, s.text]}>{fullName}</Text>
          <Text style={[styles.username, { color: '#FF6B35' }]}>@{user?.username}</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statVal, s.text]}>{orders.length}</Text>
              <Text style={[styles.statLabel, s.subtext]}>Pesanan</Text>
            </View>
            <View style={[styles.statDivider, s.divider]} />
            <View style={styles.statItem}>
              <Text style={[styles.statVal, s.text]}>{totalItems}</Text>
              <Text style={[styles.statLabel, s.subtext]}>Di Keranjang</Text>
            </View>
            <View style={[styles.statDivider, s.divider]} />
            <View style={styles.statItem}>
              <Text style={[styles.statVal, { color: '#FF6B35' }]}>
                {(totalSpent / 1000000).toFixed(1)}jt
              </Text>
              <Text style={[styles.statLabel, s.subtext]}>Total Belanja</Text>
            </View>
          </View>
        </View>

        {/* Info */}
        <View style={[styles.section, s.card]}>
          <Text style={[styles.sectionTitle, s.text]}>Informasi Akun</Text>
          <InfoRow icon="👤" label="Nama Lengkap" value={fullName} isDark={isDark} />
          <InfoRow icon="🔑" label="Username" value={user?.username} isDark={isDark} />
          <InfoRow icon="📧" label="Email" value={user?.email} isDark={isDark} />
          <InfoRow icon="📱" label="Telepon" value={user?.phone} isDark={isDark} />
          <InfoRow
            icon="📍" label="Kota"
            value={user?.address?.city ? `${user.address.city}, ${user.address.zipcode}` : null}
            isDark={isDark}
          />
        </View>

        {/* Menu */}
        <View style={[styles.section, s.card]}>
          <Text style={[styles.sectionTitle, s.text]}>Pengaturan</Text>
          {[
            { icon: '🔔', label: 'Notifikasi Pesanan' },
            { icon: '🌙', label: 'Tema Aplikasi' },
            { icon: '❓', label: 'Bantuan & FAQ' },
            { icon: 'ℹ️', label: 'Tentang KantinKu v1.0.0' },
          ].map((item, i, arr) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.menuRow, i < arr.length - 1 && s.infoRow]}
              activeOpacity={0.7}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={[styles.menuLabel, s.text]}>{item.label}</Text>
              <Text style={[s.subtext, { fontSize: 18 }]}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
          <Text style={styles.logoutText}>🚪  Keluar dari Akun</Text>
        </TouchableOpacity>

        <Text style={[styles.footer, s.subtext]}>KantinKu © 2025 • Tugas PPB</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, paddingVertical: 16 },
  headerTitle: { fontSize: 22, fontWeight: '800', letterSpacing: -0.3 },
  profileCard: {
    borderRadius: 24, marginHorizontal: 16, marginBottom: 14,
    padding: 24, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 3,
  },
  avatarWrap: { position: 'relative', marginBottom: 14 },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#FF6B35',
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#FFF', fontSize: 28, fontWeight: '800' },
  activeIndicator: {
    width: 18, height: 18, borderRadius: 9, backgroundColor: '#2ECC71',
    position: 'absolute', bottom: 2, right: 2,
    borderWidth: 2.5, borderColor: '#FFF',
  },
  fullName: { fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  username: { fontSize: 14, fontWeight: '600', marginTop: 3, marginBottom: 20 },
  statsRow: { flexDirection: 'row', alignSelf: 'stretch', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statVal: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 11, fontWeight: '600', marginTop: 2 },
  statDivider: { width: 1, height: 36, alignSelf: 'center' },
  section: {
    borderRadius: 20, marginHorizontal: 16, marginBottom: 14, padding: 18,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  sectionTitle: { fontSize: 14, fontWeight: '800', marginBottom: 14 },
  infoRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10,
    borderBottomWidth: 1,
  },
  infoIcon: { fontSize: 18, width: 28, textAlign: 'center' },
  infoLabel: { fontSize: 11, fontWeight: '600' },
  infoValue: { fontSize: 14, fontWeight: '600', marginTop: 1 },
  menuRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13,
  },
  menuIcon: { fontSize: 18, width: 28, textAlign: 'center' },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '600' },
  logoutBtn: {
    marginHorizontal: 16, marginBottom: 12, borderRadius: 16, paddingVertical: 16,
    alignItems: 'center', backgroundColor: '#FFF0EE', borderWidth: 1.5, borderColor: '#FFCDC4',
  },
  logoutText: { color: '#D94F1A', fontSize: 15, fontWeight: '800' },
  footer: { textAlign: 'center', fontSize: 12, marginBottom: 32, fontWeight: '500' },
});

const light = StyleSheet.create({
  bg: { backgroundColor: '#F5F5F0' },
  text: { color: '#1A1A2E' },
  subtext: { color: '#7B7B8D' },
  card: { backgroundColor: '#FFFFFF' },
  infoRow: { borderBottomColor: '#F0F0F3' },
  divider: { backgroundColor: '#EBEBEB' },
});

const dark = StyleSheet.create({
  bg: { backgroundColor: '#0F0F1A' },
  text: { color: '#FFFFFF' },
  subtext: { color: '#9090A8' },
  card: { backgroundColor: '#1A1A2E' },
  infoRow: { borderBottomColor: '#2A2A3E' },
  divider: { backgroundColor: '#2A2A3E' },
});
