import React, { useState, useMemo } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { ChatStackParamList } from '../navigation/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Chat } from '../types/chat';
import { Ionicons } from '@expo/vector-icons';
import { useChatStore } from '../stores/chatStore';
import ChatListItem from '../components/chatlist/ChatListItem';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatList'>;

export default function ChatListScreen({ navigation }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const chats = useChatStore((state) => state.chats);

  const filteredChats = useMemo(() => {
    return chats.filter(chat => 
      chat.participants[0].name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage?.content?.toLowerCase().includes(searchQuery.toLowerCase()) //.content?
    );
  }, [chats, searchQuery]);

  const List = FlashList as any;

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#667781" />
          <TextInput
            placeholder="Search"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#8696A0"
          />
        </View>
      </View>

      <List
        data={filteredChats}
        refreshing={false}
        onRefresh={() => {
          console.log("Refreshing chats...");
        }}
        renderItem={({ item }: { item: Chat }) => (
          <ChatListItem 
            chat={item} 
            onPress={() => navigation.navigate('ChatDetail', { chatId: item.id, name: item.participants[0].name })} 
          />
        )}
        keyExtractor={(item: Chat) => item.id}
        estimatedItemSize={79}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  searchContainer: {
    padding: 10,
    backgroundColor: 'white',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E9EDEF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F2F5',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 40,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#111B21',
  },
});