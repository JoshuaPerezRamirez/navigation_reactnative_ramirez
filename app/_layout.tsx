import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerShown: false,
          drawerActiveTintColor: '#6B21D9',
          drawerInactiveTintColor: '#1a1a1a',
          drawerActiveBackgroundColor: '#EDE9FF',
          drawerLabelStyle: {
            fontWeight: '600',
            fontSize: 16,
          },
          drawerStyle: {
            width: '80%',
          },
        }}
      >
        <Drawer.Screen
          name="home"
          options={{
            drawerLabel: 'home',
            title: 'Home',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="settings"
          options={{
            drawerLabel: 'settings',
            title: 'Settings',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

