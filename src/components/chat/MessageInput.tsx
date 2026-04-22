import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import * as Haptics from 'expo-haptics';
import { useChatStore } from '../../stores/chatStore'; 
import * as ImagePicker from 'expo-image-picker';
// Added imports for navigation and route hooks
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'; 
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../../navigation/types'; // Corrected import path

// Simplified Props for MessageInput, as navigation/route will be accessed via hooks
interface MessageInputProps {
  chatId: string;
}

// Type for the route params expected by CameraScreen
type CameraRouteParams = {
  onPictureTaken: (uri: string) => void;
};

export default function MessageInput({ chatId }: MessageInputProps) { // Removed navigation and route from props
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false); 

  const addMessage = useChatStore((state) => state.addMessage);
  // Use navigation and route hooks to access navigation and route objects
  const navigation = useNavigation<any>(); 
  const route = useRoute<RouteProp<ChatStackParamList, 'ChatDetail'>>() as any; // Using 'any' for route type here as ChatDetail might not directly pass params to MessageInput, and Camera screen params are handled differently

  const handleSend = () => {
    if (message.trim().length > 0) {
      // Logic for sending text message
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
    } else {
      // Logic for Voice Note (Simulation)
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        Alert.alert("Voice Note", "Simulation: Voice recorded and sent!");
      }, 2000);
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
        chatId: chatId, // chatId is available here
        content: '',
        image: imageUri,
        timestamp: new Date().toISOString(),
        status: 'sent' as const,
        type: 'image' as const,
      };

      addMessage(chatId, newMessage);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  // Function to handle camera press
  const handleCameraPress = () => {
    // Navigate to Camera screen and provide a callback
    // The 'Camera' screen expects 'onPictureTaken' in its params from ChatStackParamList
    navigation.navigate('Camera', { 
      onPictureTaken: (uri: string) => {
        // Add the captured image as a message
        addMessage(chatId, {
          id: Date.now().toString(),
          senderId: 'me',
          chatId: chatId, // chatId is available here and passed to addMessage
          type: 'image',
          image: uri,
          timestamp: new Date().toISOString(),
          status: 'sending' // Initial status
        });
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

          <Pressable style={styles.iconButton}>
            <Ionicons name="attach" size={24} color={theme.light.icon} />
          </Pressable>
          
          {!message && !isRecording && ( // Show camera icon only if input is empty and not recording
            <Pressable style={styles.iconButton} onPress={handleCameraPress}>
              <Ionicons name="camera-outline" size={24} color={theme.light.icon} />
            </Pressable>
          )}
        </View>

        <Pressable 
          style={[styles.sendButton, { backgroundColor: theme.light.primary }, isRecording && styles.recordingButton]} 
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
  recordingButton: { 
    backgroundColor: '#ff4b4b', 
  }
});