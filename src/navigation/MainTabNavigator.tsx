import React from 'react';
import { Alert, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CartScreen from '../screens/CartScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import { MainTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

const tabIcon = (emoji: string) => () => (
  <Text style={{ fontSize: 20 }}>{emoji}</Text>
);

function AssistantPlaceholderScreen() {
  return null;
}

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: '#131921' },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#FF9900',
        tabBarInactiveTintColor: '#6B7280',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Ana Sayfa', tabBarIcon: tabIcon('🏠') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Hesap', tabBarIcon: tabIcon('👤') }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{ title: 'Sepet', tabBarIcon: tabIcon('🛒') }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{ title: 'Kategoriler', tabBarIcon: tabIcon('☰') }}
      />
      <Tab.Screen
        name={'Assistant' as keyof MainTabParamList}
        component={AssistantPlaceholderScreen}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            Alert.alert('Bilgi', 'Bu özellik demo sürümünde bulunmuyor.');
          },
        }}
        options={{
          title: 'Asistan',
          tabBarIcon: () => (
            <Text style={{ fontSize: 22, fontWeight: '700', color: '#2563EB', lineHeight: 24 }}>
              a
            </Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}