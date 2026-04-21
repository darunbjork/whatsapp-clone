import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatList'>;

export default function ChatListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Chat List (FlashList coming Day 4)</Text>
      <Button 
        title="Go to specific chat" 
        onPress={() => navigation.navigate('ChatDetail', { chatId: '1', name: 'John Doe' })} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, fontWeight: '600' }
});