import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type ChatStackParamList = {
  ChatList: undefined;
  ChatDetail: { chatId: string; name: string };
  Camera: { onPictureTaken: (uri: string) => void };
  SelectContact: undefined; 
  Settings: undefined; 
};

export type MainTabParamList = {
  Chats: NavigatorScreenParams<ChatStackParamList>;
  Status: undefined;
  Calls: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  Modal: { title: string };
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = 
  NativeStackScreenProps<RootStackParamList, T>;
