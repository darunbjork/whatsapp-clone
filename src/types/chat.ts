import { User } from './user';
import { Message } from './message';

export interface Chat {
  id: string;
  name: string;
  avatar?: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  type: 'individual' | 'group'; 
  groupAdmin?: string;
}
