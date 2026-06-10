import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, Image,
  StyleSheet, TextInput, useColorScheme, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { MENU_DATA, CATEGORIES, CATEGORY_LABELS } from '../constants/menuData';

export default function MenuScreen() {
  const [filtered, setFiltered] = useState(MENU_DATA);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [addedIds, setAddedIds] = useState({});

  const { user } = useAuth();
  const { addItem } = useCart();
  const isDark = useColorScheme() === 'dark';
  const s = isDark ? dark : light;

  useEffect(() => {
    let result = MENU_DATA;
    if (activeCategory !== 'Semua') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (search.trim()) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFiltered(result);
  }, [search, activeCategory]);

  const handleAdd = (item) => {
    addItem(item);
    setAddedIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [item.id]: false }));
    }, 1200);
  };

  const firstName = user?.name?.firstname
    ? user.name.firstname.charAt(0).toUpperCase() + user.name.firstname.slice(1)
    : user?.username || 'Pelanggan';

  const renderItem = ({ item }) => {
    const added = addedIds[item.id];
    return (
      <View style={[styles.card, s.card]}>
        <View style={styles.imgWrap}>
          <Image source={{ uri: item.image }} style={styles.img} resizeMode="cover" />
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {item.rating.rate}</Text>
          </View>
        </View>
        <View style={styles.cardBody}>
          <Text style={[styles.catLabel, { color: '#FF6B35' }]}>
            {CATEGORY_LABELS[item.category]}
          </Text>
          <Text style={[styles.title, s.text]} numberOfLines={2}>{item.title}</Text>
          <Text style={[styles.desc, s.subtext]} numberOfLines={2}>{item.description}</Text>
          <View style={styles.cardFooter}>
            <Text style={[styles.price, { color: '#FF6B35' }]}>
              Rp {item.price.toLocaleString('id-ID')}
            </Text>
            <TouchableOpacity
              style={[styles.addBtn, added && styles.addedBtn]}
              onPress={() => handleAdd(item)}
              activeOpacity={0.8}
            >
              <Text style={styles.addBtnText}>{added ? '✓' : '+'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.root, s.bg]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, s.subtext]}>Halo, {firstName} 👋</Text>
          <Text style={[styles.headerTitle, s.text]}>Mau makan apa hari ini?</Text>
        </View>
        <View style={[styles.avatarCircle]}>
          <Text style={styles.avatarText}>
            {firstName.charAt(0).toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Search */}
      <View style={[styles.searchWrap, s.searchWrap]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[styles.searchInput, s.text]}
          placeholder="Cari menu makanan..."
          placeholderTextColor={isDark ? '#555' : '#BDBDBD'}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={{ color: '#999', fontSize: 20, paddingHorizontal: 6 }}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8, gap: 8 }}
      >
        {CATEGORIES.map(cat => {
          const active = cat === activeCategory;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, active ? styles.catChipActive : s.catChip]}
              onPress={() => setActiveCategory(cat)}
              activeOpacity={0.7}
            >
              <Text style={[styles.catChipText, active && styles.catChipTextActive]}>
                {CATEGORY_LABELS[cat]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Count */}
      <Text style={[styles.resultCount, s.subtext]}>
        {filtered.length} menu tersedia
      </Text>

      {/* List */}
      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={[styles.emptyText, s.text]}>Menu tidak ditemukan</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 14,
  },
  greeting: { fontSize: 13, fontWeight: '500' },
  headerTitle: { fontSize: 20, fontWeight: '800', marginTop: 2, letterSpacing: -0.3 },
  avatarCircle: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#FF6B35', alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  searchWrap: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 16, marginBottom: 4,
    borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10,
    borderWidth: 1.5,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15 },
  catChip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 99, borderWidth: 1.5,
  },
  catChipActive: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  catChipText: { fontSize: 12, fontWeight: '700', color: '#888' },
  catChipTextActive: { color: '#FFF' },
  resultCount: { paddingHorizontal: 20, fontSize: 12, fontWeight: '600', marginBottom: 6 },
  list: { paddingHorizontal: 12, paddingBottom: 32 },
  row: { justifyContent: 'space-between', paddingHorizontal: 4 },
  card: {
    flex: 0.48, borderRadius: 20, marginBottom: 14, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 3,
  },
  imgWrap: {
    height: 120, position: 'relative',
  },
  img: { width: '100%', height: '100%' },
  ratingBadge: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'rgba(0,0,0,0.55)', borderRadius: 8,
    paddingHorizontal: 6, paddingVertical: 2,
  },
  ratingText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
  cardBody: { padding: 10 },
  catLabel: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase', marginBottom: 3 },
  title: { fontSize: 13, fontWeight: '700', lineHeight: 18, marginBottom: 3 },
  desc: { fontSize: 11, lineHeight: 15, marginBottom: 8 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 13, fontWeight: '800' },
  addBtn: {
    width: 30, height: 30, borderRadius: 9,
    backgroundColor: '#FF6B35', alignItems: 'center', justifyContent: 'center',
  },
  addedBtn: { backgroundColor: '#2ECC71' },
  addBtnText: { color: '#FFF', fontSize: 18, fontWeight: '800', lineHeight: 20 },
  emptyWrap: { alignItems: 'center', paddingTop: 60, gap: 12 },
  emptyIcon: { fontSize: 48 },
  emptyText: { fontSize: 15, fontWeight: '600' },
});

const light = StyleSheet.create({
  bg: { backgroundColor: '#F5F5F0' },
  text: { color: '#1A1A2E' },
  subtext: { color: '#7B7B8D' },
  card: { backgroundColor: '#FFFFFF' },
  searchWrap: { backgroundColor: '#FFFFFF', borderColor: '#EBEBEB' },
  catChip: { backgroundColor: '#FFFFFF', borderColor: '#EBEBEB' },
});

const dark = StyleSheet.create({
  bg: { backgroundColor: '#0F0F1A' },
  text: { color: '#FFFFFF' },
  subtext: { color: '#9090A8' },
  card: { backgroundColor: '#1A1A2E' },
  searchWrap: { backgroundColor: '#1A1A2E', borderColor: '#2a2a3e' },
  catChip: { backgroundColor: '#1A1A2E', borderColor: '#2a2a3e' },
});
