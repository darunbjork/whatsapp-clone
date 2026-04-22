import { ChatStackParamList } from '../navigation/types';
import ChatListScreen from '../screens/ChatListScreen';
import ChatScreen from '../screens/ChatScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CameraScreen from '../screens/CameraScreen';
// Added imports for View, Text, Ionicons
import { NativeStackScreenProps, NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { View, Text } from 'react-native'; // Import View and Text
import { Ionicons } from '@expo/vector-icons'; // Import Ionicons
import { RouteProp } from '@react-navigation/native'; // Import RouteProp for typing route

// Corrected import for createNativeStackNavigator
import { createNativeStackNavigator } from '@react-navigation/native-stack'; 

const Stack = createNativeStackNavigator<ChatStackParamList>(); // Corrected usage

const screenOptions: Partial<NativeStackNavigationOptions> = {
  headerStyle: { backgroundColor: '#00a884' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

export default function MainNavigator() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="ChatList" component={ChatListScreen} options={{ title: 'WhatsApp' }} />
      <Stack.Screen 
        name="ChatDetail" 
        component={ChatScreen} 
        // Added explicit type for route parameter
        options={({ route }: { route: RouteProp<ChatStackParamList, 'ChatDetail'> }) => ({ 
          title: route.params.name,
          headerBackTitleVisible: false,
          headerRight: () => (
            <View style={{ flexDirection: 'row', marginRight: 10 }}>
              <Ionicons name="call" size={24} color="white" style={{ marginRight: 15 }} />
              <Ionicons name="videocam" size={24} color="white" />
            </View>
          )
        })}
      />
      <Stack.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{ title: 'Settings' }}
      />
      <Stack.Screen 
        name="Camera" 
        component={CameraScreen} 
        options={{ 
          presentation: 'fullScreenModal',
          headerShown: false 
        }}
      />
    </Stack.Navigator>
  );
}
