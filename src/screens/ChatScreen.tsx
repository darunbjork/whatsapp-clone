import React, { useMemo } from 'react';
import { StyleSheet, ImageBackground, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../navigation/types'; 
import { useChatStore } from '../stores/chatStore';
import MessageBubble from '../components/chat/MessageBubble';
import MessageInput from '../components/chat/MessageInput';
import { Message } from '../types/message';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatDetail'>;

export default function ChatScreen({ route }: Props) {
  const { chatId } = route.params;
  
  const allMessages = useChatStore((state) => state.messages);
  const messages = useMemo(() => allMessages[chatId] || [], [allMessages, chatId]);
  
  const List = FlashList as any;

  return (
    <ImageBackground 
      source={{ uri: 'https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png' }} 
      style={styles.background}
    >
      <View style={{ flex: 1 }}>
        <List
          data={messages}
          renderItem={({ item }: any) => (
            <MessageBubble 
              message={item} 
              isMine={item.senderId === 'me'} 
            />
          )}
          keyExtractor={(item: any) => item.id}
          estimatedItemSize={(item: Message) => item.type === 'image' ? 250 : 70} 
          onBlankArea={(offset: number) => console.log("Blank area detected:", offset)} 
          drawDistance={500}
          contentContainerStyle={styles.listContent}
        />
        <MessageInput chatId={chatId} /> 
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E5DDD5',
  },
  listContent: {
    paddingVertical: 10,
  },
});