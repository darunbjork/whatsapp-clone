import { ChatStackParamList } from '../navigation/types';
import ChatListScreen from '../screens/ChatListScreen';
import ChatScreen from '../screens/ChatScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CameraScreen from '../screens/CameraScreen';
import SelectContactScreen from '../screens/SelectContactScreen';
import CreateGroupScreen from '../screens/CreateGroupScreen'; // Import the new screen
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack'; 
import { View } from 'react-native'; 
import { Ionicons } from '@expo/vector-icons'; 
import { RouteProp } from '@react-navigation/native';

const Stack = createNativeStackNavigator<ChatStackParamList>();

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
      <Stack.Screen 
        name="SelectContact" 
        component={SelectContactScreen} 
        options={{ title: 'New Chat' }}
      />
      {/* Add the CreateGroup screen */}
      <Stack.Screen 
        name="CreateGroup" 
        component={CreateGroupScreen} 
        options={{ title: 'New Group' }} 
      />
    </Stack.Navigator>
  );
}
