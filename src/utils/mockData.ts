import { Message } from "../types/message";

export const MOCK_MESSAGES: Message[] = [
  { 
    id: '1', 
    senderId: 'u1', 
    chatId: 'c1', 
    content: 'Hey! How is the app coming along?', 
    timestamp: new Date().toISOString(), 
    status: 'read', 
    type: 'text' 
  },
  { 
    id: '2', 
    senderId: 'me', 
    chatId: 'c1', 
    content: 'It is going great! Just stabilized Day 4.', 
    timestamp: new Date().toISOString(), 
    status: 'read', 
    type: 'text' 
  },
  { 
    id: '3', 
    senderId: 'u1', 
    chatId: 'c1', 
    content: 'Awesome! React 19 was a bit of a hurdle, huh?', 
    timestamp: new Date().toISOString(), 
    status: 'read', 
    type: 'text' 
  },
];