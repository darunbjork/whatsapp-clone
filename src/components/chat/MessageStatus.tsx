import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { theme, lightTheme, darkTheme } from '../../theme'; 
import { useColorScheme, StyleSheet } from 'react-native'; 

interface Props {
  status: 'sending' | 'sent' | 'delivered' | 'read';
  size?: number;
}

export default function MessageStatus({ status, size = 16 }: Props) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? darkTheme : lightTheme;

  switch (status) {
    case 'sending':
      return <Ionicons name="time-outline" size={size} color={colors.textSecondary} />;
    case 'sent':
      return <Ionicons name="checkmark" size={size} color={colors.textSecondary} />;
    case 'delivered':
      return <Ionicons name="checkmark-done" size={size} color={colors.textSecondary} />;
    case 'read':
      return <Ionicons name="checkmark-done" size={size} color={colors.accent} />;
    default:
      return null;
  }
}
