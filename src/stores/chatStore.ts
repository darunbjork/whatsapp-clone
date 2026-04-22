import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware'; 
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Chat } from '../types/chat';
import { Message } from '../types/message';
import { MOCK_CHATS, MOCK_MESSAGES } from '../utils/mockData';

export interface User {
  id: string;
  name?: string;
  avatar?: string;
  status?: string;
}

export interface ChatState {
  chats: Chat[];
  messages: Record<string, Message[]>;
  addMessage: (chatId: string, message: Message) => void;
  clearMessages: (chatId: string) => void;
  deleteMessage: (chatId: string, messageId: string) => void; 
  markAsRead: (chatId: string) => void;
  createChat: (newChat: Chat) => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => { 
      return {
        chats: MOCK_CHATS,
        messages: {
          'c1': MOCK_MESSAGES,
          'c2': [],
        },
        
        // Implemented createChat action
        createChat: (newChat: Chat) =>
          set((state: ChatState) => ({
            chats: [newChat, ...state.chats],
            messages: { 
              ...state.messages, 
              [newChat.id]: [] // Initialize empty message array for the new chat
            }
          })),

        addMessage: (chatId: string, message: Message) => {
          set((state: ChatState) => ({
            messages: {
              ...state.messages,
              [chatId]: [...(state.messages[chatId] || []), message],
            },
            chats: state.chats.map((chat: Chat) => 
              chat.id === chatId ? { ...chat, lastMessage: message } : chat
            ),
          }));

          if (message.senderId === 'me') {
            setTimeout(() => {
              set((state: ChatState) => ({
                messages: {
                  ...state.messages,
                  [chatId]: state.messages[chatId].map((m: Message) => 
                    m.id === message.id ? { ...m, status: 'delivered' } : m
                  ),
                },
              }));
            }, 1500);
          }
        },

        clearMessages: (chatId: string) => 
          set((state: ChatState) => ({
            messages: {
              ...state.messages,
              [chatId]: [],
            }
          })),

        deleteMessage: (chatId: string, messageId: string) => 
          set((state: ChatState) => ({
            messages: {
              ...state.messages,
              [chatId]: state.messages[chatId].filter((m: Message) => m.id !== messageId),
            },
          })),

        markAsRead: (chatId: string) =>
          set((state: ChatState) => ({
            messages: {
              ...state.messages,
              [chatId]: state.messages[chatId].map((m: Message) =>
                m.senderId !== 'me' ? { ...m, status: 'read' as const } : m
              ),
            },
            chats: state.chats.map((chat: Chat) =>
              chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
            ),
          })),
      } satisfies ChatState;
    },
    {
      name: 'whatsapp-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);