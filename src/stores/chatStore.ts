import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Chat } from '../types/chat';
import { Message } from '../types/message';
import { MOCK_CHATS, MOCK_MESSAGES } from '../utils/mockData';

interface ChatState {
  chats: Chat[];
  messages: Record<string, Message[]>;
  addMessage: (chatId: string, message: Message) => void;
  clearMessages: (chatId: string) => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      chats: MOCK_CHATS,
      messages: {
        'c1': MOCK_MESSAGES,
        'c2': [],
      },
      addMessage: (chatId, message) => {
        set((state) => ({
          messages: {
            ...state.messages,
            [chatId]: [...(state.messages[chatId] || []), message],
          },
          chats: state.chats.map((chat) => 
            chat.id === chatId ? { ...chat, lastMessage: message } : chat
          ),
        }));

        if (message.senderId === 'me') {
          setTimeout(() => {
            set((state) => ({
              messages: {
                ...state.messages,
                [chatId]: state.messages[chatId].map((m) =>
                  m.id === message.id ? { ...m, status: 'delivered' } : m
                ),
              },
            }));
          }, 1500);
        }
      },
      clearMessages: (chatId) => 
        set((state) => ({
          messages: {
            ...state.messages,
            [chatId]: [],
          }
        })),
    }),
    {
      name: 'whatsapp-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);