import { Chat } from '../types/chat';
import { Message } from "../types/message";

export const MOCK_CHATS: Chat[] = [
  {
    id: 'c1',
    type: 'individual',
    participants: [{ id: 'u1', name: 'John Doe', avatar: 'https://i.pravatar.cc/150?u=u1', phoneNumber: '123' }],
    unreadCount: 2,
    lastMessage: {
      id: 'm1',
      senderId: 'u1',
      chatId: 'c1',
      content: 'Hey! How is the app coming along?',
      timestamp: new Date().toISOString(),
      status: 'read',
      type: 'text'
    },
    name: ''
  },
  {
    id: 'c2',
    type: 'individual',
    participants: [{ id: 'u2', name: 'Jane Smith', avatar: 'https://i.pravatar.cc/150?u=u2', phoneNumber: '456' }],
    unreadCount: 0,
    lastMessage: {
      id: 'm2',
      senderId: 'me',
      chatId: 'c2',
      content: 'Almost there with Day 6!',
      timestamp: new Date().toISOString(),
      status: 'read',
      type: 'text'
    },
    name: ''
  }
];

export const MOCK_MESSAGES: Message[] = [
  { id: '1', senderId: 'u1', chatId: 'c1', content: 'Hey! How is the app coming along?', timestamp: new Date().toISOString(), status: 'read', type: 'text' },
  { id: '2', senderId: 'me', chatId: 'c1', content: 'It is going great!', timestamp: new Date().toISOString(), status: 'read', type: 'text' },
];