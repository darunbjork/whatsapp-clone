import { Chat } from '../types/chat';
import { User } from '../types/user';
import { Message } from '../types/message';

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=u1',
    phoneNumber: '+46701234567',
    status: 'Hey there! I am using WhatsApp.',
    isOnline: true,
  },
  {
    id: 'u2',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=u2',
    phoneNumber: '+46707654321',
    status: 'At the gym 🏋️‍♂️',
    isOnline: false,
    lastSeen: '2026-04-21T14:30:00Z',
  },
];

export const MOCK_CHATS: Chat[] = [
  {
    id: 'c1',
    type: 'individual',
    participants: [MOCK_USERS[0]],
    unreadCount: 2,
    lastMessage: {
      id: 'm1',
      senderId: 'u1',
      chatId: 'c1',
      content: 'See you at the office tomorrow! 🚀',
      timestamp: new Date().toISOString(),
      status: 'read',
      type: 'text',
    },
  },
  {
    id: 'c2',
    type: 'individual',
    participants: [MOCK_USERS[1]],
    unreadCount: 0,
    lastMessage: {
      id: 'm2',
      senderId: 'me', // ! Represents the current user
      chatId: 'c2',
      content: 'Did you finish the React Native task?',
      timestamp: '2026-04-20T10:15:00Z',
      status: 'delivered',
      type: 'text',
    },
  },
];