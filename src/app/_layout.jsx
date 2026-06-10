import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text, useColorScheme } from 'react-native';

import { AuthProvider, useAuth } from '../context/AuthContext';
import { CartProvider, useCart } from '../context/CartContext';
import { OrderProvider } from '../context/OrderContext';
import LoginScreen from './login';

// Tab icon menggunakan emoji — tidak perlu package tambahan
function TabIcon({ emoji, color, size }) {
  return (
    <Text style={{ fontSize: size ?? 22, color, lineHeight: (size ?? 22) + 4 }}>
      {emoji}
    </Text>
  );
}

function AppTabs() {
  const { user } = useAuth();
  const { totalItems } = useCart();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const TAB_BG = isDark ? '#1A1A2E' : '#FFFFFF';
  const ACTIVE = '#FF6B35';
  const INACTIVE = isDark ? '#888' : '#BDBDBD';

  if (!user) return <LoginScreen />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: ACTIVE,
        tabBarInactiveTintColor: INACTIVE,
        tabBarStyle: {
          backgroundColor: TAB_BG,
          borderTopColor: isDark ? '#2a2a3e' : '#F0F0F0',
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Menu',
          tabBarIcon: ({ color, size }) => (
            <TabIcon emoji="🍽️" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Keranjang',
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: { backgroundColor: ACTIVE, fontSize: 11 },
          tabBarIcon: ({ color, size }) => (
            <TabIcon emoji="🛒" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Riwayat',
          tabBarIcon: ({ color, size }) => (
            <TabIcon emoji="📋" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => (
            <TabIcon emoji="👤" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <StatusBar style="auto" />
          <AppTabs />
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
}
