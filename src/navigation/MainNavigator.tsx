import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Camera, Send, FileText, Settings } from 'lucide-react-native';

import CameraScreen from '../screens/CameraScreen';
import DestinationsScreen from '../screens/DestinationsScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function MainNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="CameraScreen"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#000000',
          borderTopWidth: 0,
          elevation: 0, 
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#888888',
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'CameraScreen') {
            return <Camera color={color} size={size} />;
          } else if (route.name === 'DestinationsScreen') {
            return <Send color={color} size={size} />;
          } else if (route.name === 'HistoryScreen') {
            return <FileText color={color} size={size} />;
          } else if (route.name === 'SettingsScreen') {
            return <Settings color={color} size={size} />;
          }
        },
      })}
    >
      <Tab.Screen 
        name="CameraScreen" 
        component={CameraScreen} 
        options={{ title: 'Scanner' }} 
      />
      <Tab.Screen 
        name="DestinationsScreen" 
        component={DestinationsScreen} 
        options={{ title: 'Destinations' }} 
      />
      <Tab.Screen 
        name="HistoryScreen" 
        component={HistoryScreen} 
        options={{ title: 'History' }} 
      />
      <Tab.Screen 
        name="SettingsScreen" 
        component={SettingsScreen} 
        options={{ title: 'Settings' }} 
      />
    </Tab.Navigator>
  );
}
