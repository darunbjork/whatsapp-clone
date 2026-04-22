import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';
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
  return (
    <ChatStack.Navigator
      screenOptions={{
        headerTitleStyle: { fontWeight: 'bold' },
        headerTintColor: '#111B21',
      }}
    >
      <ChatStack.Screen 
        name="ChatList" 
        component={ChatListScreen} 
        options={{ 
          title: 'WhatsApp',
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: 20 }}>
              <Ionicons name="camera-outline" size={24} color={theme.light.primary} />
              <Ionicons name="search" size={24} color={theme.light.primary} />
              <Ionicons name="ellipsis-vertical" size={24} color={theme.light.primary} />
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
              <Ionicons name="trash-outline" size={22} color={theme.light.primary} />
            </Pressable>
          ),
        })} 
      />
    </ChatStack.Navigator>
  );
}

export default function MainNavigator() {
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
        tabBarActiveTintColor: theme.light.primary,
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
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