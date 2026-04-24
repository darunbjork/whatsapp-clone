import { ChatStackParamList } from '../navigation/types';
import ChatListScreen from '../screens/ChatListScreen';
import ChatScreen from '../screens/ChatScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CameraScreen from '../screens/CameraScreen';
import SelectContactScreen from '../screens/SelectContactScreen';
import CreateGroupScreen from '../screens/CreateGroupScreen';
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { View, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp } from '@react-navigation/native';
import MainTabNavigator from './MainTabNavigator';

const Stack = createNativeStackNavigator<ChatStackParamList>();

const screenOptions: Partial<NativeStackNavigationOptions> = {
  headerStyle: { backgroundColor: '#00a884' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

export default function MainNavigator() {
  return (
    <Stack.Navigator
      screenOptions={screenOptions}
      initialRouteName="ChatList"
    >
      <Stack.Screen
        name="ChatList" 
        component={MainTabNavigator}
        options={{ headerShown: false }} 
      />
      <Stack.Screen
        name="ChatDetail"
        component={ChatScreen}
        options={({ navigation, route }: { navigation: any; route: RouteProp<ChatStackParamList, 'ChatDetail'> }) => ({
          headerTitle: () => (
            <TouchableOpacity
              onPress={() => navigation.navigate('Settings')}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 18 }}>
                {route.params.name}
              </Text>
            </TouchableOpacity>
          ),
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
      <Stack.Screen
        name="CreateGroup"
        component={CreateGroupScreen}
        options={{ title: 'New Group' }}
      />
    </Stack.Navigator>
  );
}
