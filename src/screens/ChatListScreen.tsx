import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MOCK_CHATS } from '../utils/mockData';
import { theme } from '../theme';

export default function ChatListScreen() {
  // Testing the data flow
  const firstChat = MOCK_CHATS[0];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mock Data Test</Text>
      <View style={styles.card}>
        <Text style={styles.name}>{firstChat.participants[0].name}</Text>
        <Text style={styles.msg}>{firstChat.lastMessage?.content}</Text>
        <Text style={styles.badge}>Unread: {firstChat.unreadCount}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.light.background, padding: 20, justifyContent: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 15, backgroundColor: theme.light.surface, borderRadius: 10 },
  name: { fontWeight: 'bold', fontSize: 16 },
  msg: { color: 'gray', marginVertical: 5 },
  badge: { color: theme.light.accent, fontWeight: 'bold' }
});