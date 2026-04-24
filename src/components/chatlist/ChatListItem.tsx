import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { format } from 'date-fns';
import { Chat } from '../../types/chat';
import Avatar from '../shared/Avatar';
import UnreadBadge from './UnreadBadge';
import { theme } from '../../theme';
import { formatChatDate } from '../../utils/dateUtils';

interface Props {
  chat: Chat;
  onPress: (chat: Chat) => void;
}

export default function ChatListItem({ chat, onPress }: Props) {
  const displayName = chat.type === 'group' ? chat.name : chat.participants[0]?.name || 'Unknown';
  const displayAvatar = chat.type === 'group' ? undefined : chat.participants[0]?.avatar;

  const lastMsg = chat.lastMessage;
  const timeLabel = lastMsg ? formatChatDate(lastMsg.timestamp) : '';

  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={() => onPress(chat)}
    >
      <Avatar uri={displayAvatar} size={55} />

      <View style={styles.rightContent}>
        <View style={styles.row}>
          <Text style={styles.name} numberOfLines={1}>{displayName}</Text>
          <Text style={[styles.time, chat.unreadCount > 0 && styles.unreadTime]}>
            {timeLabel}
          </Text>
        </View>

        <View style={styles.row}>
          <Text
            style={[
              styles.message,
              chat.unreadCount > 0 && { fontWeight: '600', color: '#111B21' }
            ]}
            numberOfLines={1}
          >
            {lastMsg?.content || 'No messages yet'}
          </Text>
          <UnreadBadge count={chat.unreadCount} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  pressed: {
    backgroundColor: '#F5F5F5',
  },
  rightContent: {
    flex: 1,
    marginLeft: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E9EDEF',
    paddingBottom: 12,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111B21',
  },
  time: {
    fontSize: 12,
    color: '#667781',
  },
  unreadTime: {
    color: theme.light.accent,
    fontWeight: '600',
  },
  message: {
    fontSize: 14,
    color: '#667781',
    marginTop: 2,
    flex: 1,
    marginRight: 8,
  },
});
