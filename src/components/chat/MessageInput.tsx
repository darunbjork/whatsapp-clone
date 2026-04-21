import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import * as Haptics from 'expo-haptics';
import { useChatStore } from '../../stores/chatStore'; 

interface Props {
  chatId: string;
}

export default function MessageInput({ chatId }: Props) {
  const [message, setMessage] = useState('');
  
  const addMessage = useChatStore((state) => state.addMessage);

  const handleSend = () => {
    if (message.trim().length === 0) return;

    const newMessage = {
      id: Date.now().toString(),
      senderId: 'me',
      chatId: chatId,
      content: message,
      timestamp: new Date().toISOString(),
      status: 'sent' as const,
      type: 'text' as const,
    };

    addMessage(chatId, newMessage);
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setMessage('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.container}>
        <View style={styles.inputContainer}>
          <Pressable style={styles.iconButton}>
            <Ionicons name="happy-outline" size={24} color={theme.light.icon} />
          </Pressable>
          
          <TextInput
            style={styles.input}
            placeholder="Message"
            multiline
            value={message}
            onChangeText={setMessage}
            placeholderTextColor="#8696A0"
          />

          <Pressable style={styles.iconButton}>
            <Ionicons name="attach" size={24} color={theme.light.icon} />
          </Pressable>
          
          {!message && (
            <Pressable style={styles.iconButton}>
              <Ionicons name="camera-outline" size={24} color={theme.light.icon} />
            </Pressable>
          )}
        </View>

        <Pressable 
          style={[styles.sendButton, { backgroundColor: theme.light.primary }]} 
          onPress={handleSend}
        >
          <Ionicons 
            name={message.length > 0 ? "send" : "mic"} 
            size={22} 
            color="white" 
          />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 8,
    paddingBottom: Platform.OS === 'ios' ? 30 : 8, 
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 25,
    marginRight: 8,
    paddingHorizontal: 8,
    alignItems: 'flex-end',
    minHeight: 40,
  },
  input: {
    flex: 1,
    marginHorizontal: 8,
    paddingVertical: 10,
    fontSize: 16,
    maxHeight: 120,
    color: '#111B21',
  },
  iconButton: {
    padding: 8,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
});