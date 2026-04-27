import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import * as Haptics from 'expo-haptics';
import { useChatStore } from '../../stores/chatStore';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ChatStackParamList } from '../../navigation/types';
import { Audio } from 'expo-av';
import * as DocumentPicker from 'expo-document-picker';

interface MessageInputProps {
  chatId: string;
  onMessageSent?: () => void; 
}

type CameraRouteParams = {
  onPictureTaken: (uri: string) => void;
};

export default function MessageInput({ chatId, onMessageSent }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);

  const addMessage = useChatStore((state) => state.addMessage);
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<ChatStackParamList, 'ChatDetail' | 'Camera'>>() as any;

  const sendTextMessage = () => {
    if (message.trim().length > 0) {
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
      onMessageSent?.(); 
    }
  };

  async function startRecording() {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (permission.status !== 'granted') {
        alert('Permission to access microphone is required!');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(recording);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setIsRecording(true);
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  }

  async function stopRecording() {
    setIsRecording(false);
    if (!recording) return;

    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();

    if (uri) {
      addMessage(chatId, {
        id: Date.now().toString(),
        senderId: 'me',
        chatId: chatId,
        type: 'audio',
        content: 'Voice message',
        audioUri: uri,
        timestamp: new Date().toISOString(),
        status: 'sent',
      });
      setRecording(null);
      onMessageSent?.(); 
    }
  }

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*', 
        copyToCacheDirectory: true,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const newMessage = {
          id: Date.now().toString(),
          senderId: 'me',
          chatId: chatId,
          content: `📎 ${file.name}`,
          metadata: {
            fileUri: file.uri,
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.mimeType,
          },
          timestamp: new Date().toISOString(),
          status: 'sent' as const,
          type: 'file' as const, 
        };
        addMessage(chatId, newMessage);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onMessageSent?.();
      }
    } catch (err) {
      console.error('Error picking document:', err);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const imageUri = result.assets[0].uri;

      const newMessage = {
        id: Date.now().toString(),
        senderId: 'me',
        chatId: chatId,
        content: '',
        image: imageUri,
        timestamp: new Date().toISOString(),
        status: 'sent' as const,
        type: 'image' as const,
      };

      addMessage(chatId, newMessage);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onMessageSent?.(); 
    }
  };

  const handleCameraPress = () => {
    navigation.navigate('Camera', {
      onPictureTaken: (uri: string) => {
        addMessage(chatId, {
          id: Date.now().toString(),
          senderId: 'me',
          chatId: chatId,
          type: 'image',
          image: uri,
          timestamp: new Date().toISOString(),
          status: 'sending'
        });
        onMessageSent?.(); 
      }
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.container}>
        <View style={styles.inputContainer}>
          <Pressable style={styles.iconButton}>
            <Ionicons name="happy-outline" size={24} color={theme.light.icon} />
          </Pressable>

          <TextInput
            style={styles.input}
            placeholder={isRecording ? "Recording..." : "Message"}
            multiline
            value={message}
            onChangeText={setMessage}
            placeholderTextColor="#8696A0"
          />

          <Pressable style={styles.iconButton} onPress={pickImage}>
            <Ionicons name="image-outline" size={24} color={theme.light.icon} />
          </Pressable>

          <Pressable style={styles.iconButton} onPress={pickDocument}>
            <Ionicons name="attach-outline" size={24} color={theme.light.icon} />
          </Pressable>

          {!message && !isRecording && (
            <Pressable style={styles.iconButton} onPress={handleCameraPress}>
              <Ionicons name="camera-outline" size={24} color={theme.light.icon} />
            </Pressable>
          )}
        </View>

        <Pressable
          onLongPress={!message.length && !isRecording ? startRecording : undefined}
          onPressOut={!message.length && isRecording ? stopRecording : undefined}
          onPress={message.length > 0 ? sendTextMessage : undefined}
          style={({ pressed }) => [
            styles.sendButton,
            { backgroundColor: theme.light.primary },
            isRecording && styles.recordingButton,
            pressed && !isRecording && styles.sendButtonPressed
          ]}
        >
          <Ionicons
            name={message.length > 0 ? "send" : "mic"} // ! Show send icon if message has text, otherwise mic
            size={24}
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
  recordingButton: {
    backgroundColor: '#ff4b4b',
  },
  sendButtonPressed: {
    opacity: 0.8,
  }
});