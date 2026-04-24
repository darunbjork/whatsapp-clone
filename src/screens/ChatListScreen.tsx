import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { ChatStackParamList } from '../navigation/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Chat } from '../types/chat';
import { Ionicons } from '@expo/vector-icons';
import { useChatStore, ChatState } from '../stores/chatStore';
import ChatListItem from '../components/chatlist/ChatListItem';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatList'>;

const EmptyState = () => (
  <View style={styles.emptyContainer}>
    <Ionicons name="chatbubbles-outline" size={80} color="#E9EDEF" />
    <Text style={styles.emptyText}>No chats yet</Text>
    <Text style={styles.emptySubtext}>Tap the message icon to start chatting with your friends.</Text>
  </View>
);

export default function ChatListScreen({ navigation }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const chats = useChatStore((state: ChatState) => state.chats);

  const filteredChats = useMemo(() => {
    return chats.filter((chat: Chat) =>
      (chat.type === 'group' ? chat.name : chat.participants[0]?.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage?.content?.toLowerCase().includes(searchQuery.toLowerCase())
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
            onPress={() => navigation.navigate('ChatDetail', {
              chatId: item.id,
              name: item.type === 'group' ? item.name : item.participants[0]?.name || 'Unknown'
            })}
          />
        )}
        keyExtractor={(item: Chat) => item.id}
        estimatedItemSize={79}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={{
          paddingBottom: 0,
          paddingTop: 10
        }}
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('SelectContact')}
      >
        <Ionicons name="chatbubble-ellipses" size={24} color="white" />
      </TouchableOpacity>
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#667781',
    marginTop: 15,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8696A0',
    textAlign: 'center',
    marginTop: 5,
  },
  fab: {
    position: 'absolute',
    right: 30,
    bottom: 30,
    backgroundColor: '#00a884',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000', //! for iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  }
});
