import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import NewPostScreen from '../screens/NewPostScreen';
import GiftCardsScreen from '../screens/GiftCardsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ symbol, focused }: { symbol: string; focused: boolean }) {
  return <Text style={[styles.icon, focused && styles.iconFocused]}>{symbol}</Text>;
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#777',
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon symbol="⌂" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="MapTab"
        component={MapScreen}
        options={{
          title: 'Map',
          tabBarIcon: ({ focused }) => <TabIcon symbol="📍" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="NewPostTab"
        component={NewPostScreen}
        options={{
          title: 'Post',
          tabBarIcon: ({ focused }) => <TabIcon symbol="＋" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="GiftsTab"
        component={GiftCardsScreen}
        options={{
          title: 'Gifts',
          tabBarIcon: ({ focused }) => <TabIcon symbol="🎁" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon symbol="●" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0b0b0b',
    borderTopColor: '#222',
    borderTopWidth: 1,
    paddingTop: 4,
    height: 58,
  },
  tabLabel: { fontSize: 10, fontWeight: '600' },
  icon: { fontSize: 18, opacity: 0.55, marginBottom: -2 },
  iconFocused: { opacity: 1 },
});
