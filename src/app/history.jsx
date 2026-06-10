import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, Image,
  StyleSheet, useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOrders } from '../context/OrderContext';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function OrderDetailModal({ order, onClose, isDark }) {
  const s = isDark ? dark : light;
  return (
    <View style={styles.modalOverlay}>
      <View style={[styles.modalCard, s.card]}>
        <View style={styles.modalHeader}>
          <View>
            <Text style={[styles.modalOrderId, { color: '#FF6B35' }]}>{order.id}</Text>
            <Text style={[styles.modalDate, s.subtext]}>{formatDate(order.date)}</Text>
          </View>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={[{ fontSize: 20 }, s.text]}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.divider, s.divider]} />

        <Text style={[styles.modalSectionTitle, s.text]}>Item Pesanan</Text>
        {order.items.map(item => (
          <View key={item.id} style={styles.modalItem}>
            <Image source={{ uri: item.image }} style={styles.modalItemImg} resizeMode="contain" />
            <View style={{ flex: 1 }}>
              <Text style={[styles.modalItemTitle, s.text]} numberOfLines={2}>{item.title}</Text>
              <Text style={[styles.modalItemSub, s.subtext]}>
                {item.qty} × Rp {item.price.toLocaleString('id-ID')}
              </Text>
            </View>
            <Text style={{ color: '#FF6B35', fontWeight: '800', fontSize: 13 }}>
              Rp {(item.price * item.qty).toLocaleString('id-ID')}
            </Text>
          </View>
        ))}

        <View style={[styles.divider, s.divider]} />

        <View style={styles.modalRow}>
          <Text style={[styles.modalTotalLabel, s.text]}>Total Pembayaran</Text>
          <Text style={styles.modalTotalVal}>
            Rp {(order.total).toLocaleString('id-ID')}
          </Text>
        </View>

        <View style={styles.statusRow}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>✅ {order.status}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function HistoryScreen() {
  const { orders } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const isDark = useColorScheme() === 'dark';
  const s = isDark ? dark : light;

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const totalItems = orders.reduce((sum, o) => sum + o.items.reduce((s2, i) => s2 + i.qty, 0), 0);

  const renderOrder = ({ item }) => (
    <TouchableOpacity
      style={[styles.orderCard, s.card]}
      onPress={() => setSelectedOrder(item)}
      activeOpacity={0.85}
    >
      <View style={styles.orderRow}>
        <View style={styles.orderIconWrap}>
          <Text style={styles.orderIcon}>🧾</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.orderId, { color: '#FF6B35' }]}>{item.id}</Text>
          <Text style={[styles.orderDate, s.subtext]}>{formatDate(item.date)}</Text>
          <Text style={[styles.orderItems, s.subtext]}>
            {item.items.length} jenis produk • {item.items.reduce((s2, i) => s2 + i.qty, 0)} item
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end', gap: 6 }}>
          <Text style={[styles.orderTotal, s.text]}>
            Rp {item.total.toLocaleString('id-ID')}
          </Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>✅ {item.status}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.root, s.bg]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, s.text]}>Riwayat Pesanan</Text>
      </View>

      {orders.length > 0 && (
        <View style={styles.statsRow}>
          <View style={[styles.statCard, s.card]}>
            <Text style={[styles.statVal, { color: '#FF6B35' }]}>{orders.length}</Text>
            <Text style={[styles.statLabel, s.subtext]}>Total Pesanan</Text>
          </View>
          <View style={[styles.statCard, s.card]}>
            <Text style={[styles.statVal, { color: '#FF6B35' }]}>{totalItems}</Text>
            <Text style={[styles.statLabel, s.subtext]}>Total Item</Text>
          </View>
          <View style={[styles.statCard, s.card]}>
            <Text style={[styles.statVal, { color: '#FF6B35' }]} numberOfLines={1} adjustsFontSizeToFit>
              {(totalSpent / 1000000).toFixed(1)}jt
            </Text>
            <Text style={[styles.statLabel, s.subtext]}>Total Belanja</Text>
          </View>
        </View>
      )}

      {orders.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={[styles.emptyTitle, s.text]}>Belum Ada Pesanan</Text>
          <Text style={[styles.emptySub, s.subtext]}>
            Pesanan yang berhasil akan muncul di sini
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrder}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          isDark={isDark}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, paddingVertical: 16 },
  headerTitle: { fontSize: 22, fontWeight: '800', letterSpacing: -0.3 },
  statsRow: {
    flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 14,
  },
  statCard: {
    flex: 1, borderRadius: 16, padding: 14, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  statVal: { fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  statLabel: { fontSize: 11, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  list: { paddingHorizontal: 16, paddingBottom: 32 },
  orderCard: {
    borderRadius: 18, padding: 14, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  orderRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  orderIconWrap: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: '#FFF0EA', alignItems: 'center', justifyContent: 'center',
  },
  orderIcon: { fontSize: 20 },
  orderId: { fontSize: 13, fontWeight: '800' },
  orderDate: { fontSize: 12, marginTop: 2 },
  orderItems: { fontSize: 12, marginTop: 3 },
  orderTotal: { fontSize: 14, fontWeight: '800' },
  statusBadge: {
    backgroundColor: '#E8F8EF', paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 99,
  },
  statusText: { fontSize: 11, fontWeight: '700', color: '#27AE60' },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  emptyIcon: { fontSize: 56, marginBottom: 6 },
  emptyTitle: { fontSize: 18, fontWeight: '800' },
  emptySub: { fontSize: 14, textAlign: 'center' },
  // Modal
  modalOverlay: {
    ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end', zIndex: 999,
  },
  modalCard: { borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, maxHeight: '85%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
  modalOrderId: { fontSize: 16, fontWeight: '800' },
  modalDate: { fontSize: 12, marginTop: 2 },
  closeBtn: { padding: 4 },
  divider: { height: 1, marginVertical: 12 },
  modalSectionTitle: { fontSize: 14, fontWeight: '800', marginBottom: 12 },
  modalItem: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  modalItemImg: { width: 48, height: 48, borderRadius: 10 },
  modalItemTitle: { fontSize: 12, fontWeight: '600', lineHeight: 17 },
  modalItemSub: { fontSize: 11, marginTop: 3 },
  modalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  modalTotalLabel: { fontSize: 15, fontWeight: '700' },
  modalTotalVal: { fontSize: 18, fontWeight: '800', color: '#FF6B35' },
  statusRow: { alignItems: 'flex-start' },
});

const light = StyleSheet.create({
  bg: { backgroundColor: '#F5F5F0' },
  text: { color: '#1A1A2E' },
  subtext: { color: '#7B7B8D' },
  card: { backgroundColor: '#FFFFFF' },
  divider: { backgroundColor: '#F0F0F3' },
});

const dark = StyleSheet.create({
  bg: { backgroundColor: '#0F0F1A' },
  text: { color: '#FFFFFF' },
  subtext: { color: '#9090A8' },
  card: { backgroundColor: '#1A1A2E' },
  divider: { backgroundColor: '#2A2A3E' },
});
