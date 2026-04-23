import { User } from './user';
import { Message } from './message';

export interface Chat {
  id: string;
  name: string;
  avatar?: string;
  participants: User[]; // Now strictly an array of User objects
  lastMessage?: Message;
  unreadCount: number;
  type: 'individual' | 'group'; // 🟢 Added type distinction
  groupAdmin?: string; // ID of the person who created it
}
