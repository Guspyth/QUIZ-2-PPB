import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, Image,
  StyleSheet, useColorScheme, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';

export default function CartScreen() {
  const { items, updateQty, removeItem, clearCart, totalItems, totalPrice } = useCart();
  const { placeOrder } = useOrders();
  const { user } = useAuth();
  const [ordered, setOrdered] = useState(false);
  const isDark = useColorScheme() === 'dark';
  const s = isDark ? dark : light;

  const TAX_RATE = 0.11;
  const tax = totalPrice * TAX_RATE;
  const grandTotal = totalPrice + tax;

  const handleCheckout = () => {
    if (items.length === 0) return;
    Alert.alert(
      '✅ Konfirmasi Pesanan',
      `Total pembayaran:\nRp ${(grandTotal).toLocaleString('id-ID')}\n\nLanjutkan?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Pesan Sekarang',
          onPress: () => {
            placeOrder(items, grandTotal, user);
            clearCart();
            setOrdered(true);
            setTimeout(() => setOrdered(false), 3000);
          },
        },
      ]
    );
  };

  if (ordered) {
    return (
      <SafeAreaView style={[styles.root, s.bg]}>
        <View style={styles.successWrap}>
          <Text style={styles.successIcon}>🎉</Text>
          <Text style={[styles.successTitle, s.text]}>Pesanan Berhasil!</Text>
          <Text style={[styles.successSub, s.subtext]}>
            Pesanan kamu sedang diproses{'\n'}Silahkan cek riwayat pesanan
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }) => (
    <View style={[styles.cartItem, s.card]}>
      <Image source={{ uri: item.image }} style={styles.cartImg} resizeMode="contain" />
      <View style={styles.cartInfo}>
        <Text style={[styles.cartTitle, s.text]} numberOfLines={2}>{item.title}</Text>
        <Text style={{ color: '#FF6B35', fontSize: 14, fontWeight: '800', marginTop: 4 }}>
          Rp {item.price.toLocaleString('id-ID')}
        </Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={[styles.qtyBtn, s.qtyBtn]}
            onPress={() => updateQty(item.id, item.qty - 1)}
          >
            <Text style={[styles.qtyBtnText, s.text]}>−</Text>
          </TouchableOpacity>
          <Text style={[styles.qtyNum, s.text]}>{item.qty}</Text>
          <TouchableOpacity
            style={[styles.qtyBtn, s.qtyBtn]}
            onPress={() => updateQty(item.id, item.qty + 1)}
          >
            <Text style={[styles.qtyBtnText, s.text]}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => removeItem(item.id)}
          >
            <Text style={styles.deleteBtnText}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.root, s.bg]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, s.text]}>Keranjang Saya</Text>
        {items.length > 0 && (
          <TouchableOpacity onPress={() => {
            Alert.alert('Hapus Semua', 'Kosongkan keranjang?', [
              { text: 'Batal', style: 'cancel' },
              { text: 'Ya, kosongkan', onPress: clearCart, style: 'destructive' },
            ]);
          }}>
            <Text style={{ color: '#E74C3C', fontSize: 13, fontWeight: '700' }}>Hapus Semua</Text>
          </TouchableOpacity>
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={[styles.emptyTitle, s.text]}>Keranjang Masih Kosong</Text>
          <Text style={[styles.emptySub, s.subtext]}>
            Yuk pilih menu lezat yang kamu suka!
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={item => String(item.id)}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />

          {/* Summary */}
          <View style={[styles.summary, s.card]}>
            <Text style={[styles.summaryTitle, s.text]}>Ringkasan Pesanan</Text>

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, s.subtext]}>Subtotal ({totalItems} item)</Text>
              <Text style={[styles.summaryVal, s.text]}>
                Rp {(totalPrice).toLocaleString('id-ID')}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, s.subtext]}>Pajak (11%)</Text>
              <Text style={[styles.summaryVal, s.text]}>
                Rp {(tax).toLocaleString('id-ID')}
              </Text>
            </View>
            <View style={[styles.divider, s.divider]} />
            <View style={styles.summaryRow}>
              <Text style={[styles.totalLabel, s.text]}>Total</Text>
              <Text style={styles.totalVal}>
                Rp {(grandTotal).toLocaleString('id-ID')}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={handleCheckout}
              activeOpacity={0.85}
            >
              <Text style={styles.checkoutText}>Pesan Sekarang 🛍️</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16,
  },
  headerTitle: { fontSize: 22, fontWeight: '800', letterSpacing: -0.3 },
  list: { paddingHorizontal: 16, paddingBottom: 8 },
  cartItem: {
    flexDirection: 'row', borderRadius: 18, padding: 14,
    marginBottom: 12, gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  cartImg: { width: 70, height: 70, borderRadius: 12 },
  cartInfo: { flex: 1, justifyContent: 'space-between' },
  cartTitle: { fontSize: 13, fontWeight: '600', lineHeight: 18 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  qtyBtn: {
    width: 30, height: 30, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 18, fontWeight: '700', lineHeight: 20 },
  qtyNum: { fontSize: 15, fontWeight: '800', minWidth: 22, textAlign: 'center' },
  deleteBtn: { marginLeft: 'auto', padding: 4 },
  deleteBtnText: { fontSize: 18 },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  emptyIcon: { fontSize: 60, marginBottom: 6 },
  emptyTitle: { fontSize: 18, fontWeight: '800' },
  emptySub: { fontSize: 14, textAlign: 'center' },
  summary: {
    borderRadius: 24, padding: 20, margin: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08, shadowRadius: 16, elevation: 8,
  },
  summaryTitle: { fontSize: 15, fontWeight: '800', marginBottom: 14 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { fontSize: 14 },
  summaryVal: { fontSize: 14, fontWeight: '600' },
  divider: { height: 1, marginVertical: 10 },
  totalLabel: { fontSize: 16, fontWeight: '800' },
  totalVal: { fontSize: 18, fontWeight: '800', color: '#FF6B35' },
  successWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  successIcon: { fontSize: 72 },
  successTitle: { fontSize: 24, fontWeight: '800' },
  successSub: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  checkoutBtn: {
    backgroundColor: '#FF6B35', borderRadius: 16, paddingVertical: 16,
    alignItems: 'center', marginTop: 14,
    shadowColor: '#FF6B35', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3, shadowRadius: 12, elevation: 6,
  },
  checkoutText: { color: '#FFF', fontSize: 16, fontWeight: '800' },
});

const light = StyleSheet.create({
  bg: { backgroundColor: '#F5F5F0' },
  text: { color: '#1A1A2E' },
  subtext: { color: '#7B7B8D' },
  card: { backgroundColor: '#FFFFFF' },
  qtyBtn: { backgroundColor: '#F0F0F3' },
  divider: { backgroundColor: '#F0F0F3' },
});

const dark = StyleSheet.create({
  bg: { backgroundColor: '#0F0F1A' },
  text: { color: '#FFFFFF' },
  subtext: { color: '#9090A8' },
  card: { backgroundColor: '#1A1A2E' },
  qtyBtn: { backgroundColor: '#252535' },
  divider: { backgroundColor: '#2A2A3E' },
});
