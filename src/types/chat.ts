import { Message } from './message';
import { User } from './user';

export type ChatType = 'individual' | 'group';

export interface Chat {
  id: string;
  type: ChatType;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  groupName?: string;
  groupImage?: string;
}