import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type ChatStackParamList = {
  ChatList: undefined;
  ChatDetail: { chatId: string; name: string };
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