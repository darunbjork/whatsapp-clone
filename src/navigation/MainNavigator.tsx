import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, View, useColorScheme } from 'react-native';
import { MainTabParamList, ChatStackParamList } from './types';
import ChatListScreen from '../screens/ChatListScreen';
import ChatScreen from '../screens/ChatScreen';
import StatusScreen from '../screens/StatusScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { theme } from '../theme';
import { useChatStore } from '../stores/chatStore';

const Tab = createBottomTabNavigator<MainTabParamList>();
const ChatStack = createNativeStackNavigator<ChatStackParamList>();

function ChatStackNavigator() {
  const colorScheme = useColorScheme();
  const colors = theme[colorScheme ?? 'light'];

  return (
    <ChatStack.Navigator
      screenOptions={({ route }) => ({
        headerTitleStyle: { fontWeight: 'bold' },
        headerTintColor: colors.text,
        headerStyle: { backgroundColor: colors.background },
        headerRight: () => (
          <View style={{ flexDirection: 'row', gap: 20 }}>
            <Ionicons name="camera-outline" size={24} color={colors.primary} />
            <Ionicons name="search" size={24} color={colors.primary} />
            <Ionicons name="ellipsis-vertical" size={24} color={colors.primary} />
          </View>
        )
      })}
    >
      <ChatStack.Screen 
        name="ChatList" 
        component={ChatListScreen} 
        options={{ 
          title: 'WhatsApp',
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: 20 }}>
              <Ionicons name="camera-outline" size={24} color={colors.primary} />
              <Ionicons name="search" size={24} color={colors.primary} />
              <Ionicons name="ellipsis-vertical" size={24} color={colors.primary} />
            </View>
          )
        }} 
      />
      <ChatStack.Screen 
        name="ChatDetail" 
        component={ChatScreen} 
        options={({ route }) => ({ 
          title: (route.params as any)?.name ?? 'Chat',
          headerBackTitleVisible: false,
          headerRight: () => (
            <Pressable onPress={() => useChatStore.getState().clearMessages((route.params as any).chatId)}>
              <Ionicons name="trash-outline" size={22} color={colors.primary} />
            </Pressable>
          ),
        })} 
      />
    </ChatStack.Navigator>
  );
}

export default function MainNavigator() {
  const colorScheme = useColorScheme();
  const colors = theme[colorScheme ?? 'light'];

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'chatbubbles';
          if (route.name === 'Status') iconName = 'ellipse-outline';
          else if (route.name === 'Calls') iconName = 'call-outline';
          else if (route.name === 'Settings') iconName = 'settings-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.background },
        headerShown: true, // Explicitly set to true to ensure headers are shown
      })}
    >
      <Tab.Screen name="Chats" component={ChatStackNavigator} />
      <Tab.Screen name="Status" component={StatusScreen} />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{ headerShown: true, title: 'Settings' }} 
      />
    </Tab.Navigator>
  );
}