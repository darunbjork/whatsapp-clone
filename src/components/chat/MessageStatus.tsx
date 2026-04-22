import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';

interface Props {
  status: 'sending' | 'sent' | 'delivered' | 'read';
  size?: number;
}

export default function MessageStatus({ status, size = 16 }: Props) {
  switch (status) {
    case 'sending':
      return <Ionicons name="time-outline" size={size} color="#667781" />;
    case 'sent':
      return <Ionicons name="checkmark" size={size} color="#667781" />;
    case 'delivered':
      return <Ionicons name="checkmark-done" size={size} color="#667781" />;
    case 'read':
      return <Ionicons name="checkmark-done" size={size} color={theme.light.accent} />;
    default:
      return null;
  }
}