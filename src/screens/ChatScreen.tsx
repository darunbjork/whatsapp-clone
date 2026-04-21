import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../navigation/types';
import { theme } from '../theme';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatDetail'>;

export default function ChatScreen({ route }: Props) {
  const { name } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Chatting with {name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: theme.light.background 
  },
  text: { fontSize: 18, color: theme.light.text }
});