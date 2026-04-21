export interface User {
  id: string;
  name: string;
  avatar?: string;
  status?: string; // * WhatsApp "About" info
  phoneNumber: string;
  isOnline?: boolean;
  lastSeen?: string;
}

export interface Contact extends User {
  isContact: boolean;
}