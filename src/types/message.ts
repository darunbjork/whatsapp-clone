export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';
export type MessageType = 'text' | 'image' | 'audio' | 'location' | 'video' | 'file';

export interface Message {
  id: string;
  senderId: string;
  chatId: string;
  content?: string; // ! Make content optional for image-only messages
  image?: string; // ! Add optional image field for media URI
  audioUri?: string;
  timestamp: string;
  status: MessageStatus;
  type: MessageType;
  replyTo?: string; // ! ID of the message being replied to
  metadata?: {
    duration?: number; // ! For audio
    fileSize?: number;
    width?: number;
    height?: number;
    fileUri?: string;
    fileName?: string;
    mimeType?: string;
  };
}