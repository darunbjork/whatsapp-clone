import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { StyleSheet, ImageBackground, View, useColorScheme, Pressable, TextInput, NativeSyntheticEvent, NativeScrollEvent, Alert } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { ChatStackParamList } from '../navigation/types';
import { useChatStore } from '../stores/chatStore';
import MessageBubble from '../components/chat/MessageBubble';
import MessageInput from '../components/chat/MessageInput';
import { Message } from '../types/message';
import { theme } from '../theme';
import { Ionicons } from '@expo/vector-icons';

import { KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatDetail'>;

export default function ChatScreen({ route }: Props) {
  const { chatId } = route.params;
  const navigation = useNavigation<any>();
  const [isSearching, setIsSearching] = useState(false);
  const [innerSearch, setInnerSearch] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  const markAsRead = useChatStore((state) => state.markAsRead);
  const addMessage = useChatStore((state) => state.addMessage); 

  const allMessages = useChatStore((state) => state.messages);
  const chat = useChatStore((state) => state.chats.find(c => c.id === chatId));

  if (!chat) {
    return null;
  }

  const sendMessageAsOther = useCallback(() => {
    if (!chat) return;
    const otherParticipants = chat.participants.filter(p => p.id !== 'me');
    if (otherParticipants.length === 0) return;
    const randomOther = otherParticipants[Math.floor(Math.random() * otherParticipants.length)];
    const replyMessage: Message = {
      id: Date.now().toString(),
      senderId: randomOther.id,
      chatId: chatId,
      content: `Message from ${randomOther.name}`,
      timestamp: new Date().toISOString(),
      status: 'read',
      type: 'text',
    };
    addMessage(chatId, replyMessage);
  }, [chat, chatId, addMessage]);

  const triggerAutoReply = useCallback(() => {
    if (!chat) return;
    const lastMsg = allMessages[chatId]?.[allMessages[chatId].length - 1];
    if (lastMsg && lastMsg.senderId !== 'me') return;
  
    setTimeout(() => {
      let otherParticipants = chat.participants.filter(p => p.id !== 'me');
      if (otherParticipants.length === 0) return;
      const randomOther = otherParticipants[Math.floor(Math.random() * otherParticipants.length)];
      
      const replyMessage: Message = {
        id: Date.now().toString(),
        senderId: randomOther.id,
        chatId: chatId,
        content: `Auto reply from ${randomOther.name}`,
        timestamp: new Date().toISOString(),
        status: 'read',
        type: 'text',
      };
      addMessage(chatId, replyMessage);
    }, 2000);
  }, [chat, chatId, allMessages, addMessage]);

  const messages = useMemo(() => {
    const list = allMessages[chatId] || [];
    if (!innerSearch) return list;
    return list.filter(m => m.content && m.content.toLowerCase().includes(innerSearch.toLowerCase()));
  }, [allMessages, chatId, innerSearch]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={{ flexDirection: 'row', marginRight: 10 }}>
          <Pressable onPress={sendMessageAsOther} style={{ marginRight: 15 }}>
            <Ionicons name="chatbubble-ellipses" size={24} color="white" />
          </Pressable>
          <Pressable onPress={() => {
            setIsSearching(!isSearching);
            if (isSearching) setInnerSearch('');
          }}>
            <Ionicons name={isSearching ? "close" : "search"} size={24} color="white" />
          </Pressable>
        </View>
      ),
    });
  }, [isSearching, navigation, innerSearch, chat, chatId, addMessage, sendMessageAsOther]); 
  useEffect(() => {
    markAsRead(chatId);
  }, [chatId, markAsRead]);

  const List = FlashList as any;

  const colorScheme = useColorScheme();
  const colors = theme[colorScheme ?? 'light'];

  const renderItem = ({ item }: { item: Message }) => {
    const isMine = item.senderId === 'me';
    const sender = chat.type === 'group'
      ? chat.participants.find((p: any) => p.id === item.senderId)
      : null;

    return (
      <MessageBubble
        message={item}
        isMine={isMine}
        senderName={sender?.name}
        showSenderName={chat.type === 'group' && !isMine}
      />
    );
  };

  return (
    <ImageBackground
      source={{ uri: 'https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png' }}
      style={[styles.background, { backgroundColor: colors.chatBackground }]}
      imageStyle={{ opacity: colorScheme === 'dark' ? 0.05 : 0.4 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={90}
        >
          <View style={{ flex: 1 }}>
            {isSearching && (
              <View style={styles.inlineSearch}>
                <TextInput
                  placeholder="Search messages..."
                  style={styles.searchInput}
                  autoFocus
                  value={innerSearch}
                  onChangeText={setInnerSearch}
                />
              </View>
            )}

            <List
              data={messages}
              renderItem={renderItem}
              keyExtractor={(item: Message) => item.id}
              estimatedItemSize={(item: Message) => item.type === 'image' ? 250 : 70}
              onBlankArea={(offset: number) => console.log("Blank area detected:", offset)}
              drawDistance={500}
              contentContainerStyle={[styles.listContent, { paddingBottom: 20 }]}
              showsVerticalScrollIndicator={true}
              indicatorStyle="black"
              maintainVisibleContentPosition={{
                minIndexForVisible: 0,
              }}
              onScroll={(event: NativeSyntheticEvent<NativeScrollEvent>) => {
                const offsetY = event.nativeEvent.contentOffset.y;
                if (offsetY > 50 && currentDate !== 'April 22, 2026') {
                  setCurrentDate('April 22, 2026');
                } else if (offsetY <= 50 && currentDate !== '') {
                  setCurrentDate('');
                }
              }}
            />
            <MessageInput chatId={chatId} onMessageSent={triggerAutoReply} />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 10,
  },
  inlineSearch: {
    backgroundColor: 'white',
    padding: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E9EDEF',
  },
  searchInput: {
    backgroundColor: '#F0F2F5',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
    fontSize: 16,
  },
});