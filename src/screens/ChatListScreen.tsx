import React from 'react';
import { StyleSheet, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { MOCK_CHATS } from '../utils/mockData';
import ChatListItem from '../components/chatlist/ChatListItem';
import { ChatStackParamList } from '../navigation/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Chat } from '../types/chat';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatList'>;

export default function ChatListScreen({ navigation }: Props) {
  
  const handleChatPress = (chat: Chat) => {
    navigation.navigate('ChatDetail', { 
      chatId: chat.id, 
      name: chat.participants[0].name 
    });
  };

  const List = FlashList as any;

  return (
    <View style={styles.container}>
      <List
        data={MOCK_CHATS}
        renderItem={({ item }: { item: Chat }) => (
          <ChatListItem 
            chat={item} 
            onPress={() => handleChatPress(item)} 
          />
        )}
        keyExtractor={(item: Chat) => item.id}
        estimatedItemSize={79}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});