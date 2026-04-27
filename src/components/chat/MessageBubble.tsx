import { View, Text, StyleSheet, Image, useColorScheme, Pressable, Alert } from 'react-native';
import { format } from 'date-fns';
import { Message } from '../../types/message';
import { theme } from '../../theme';
import MessageStatus from './MessageStatus';
import { Ionicons } from '@expo/vector-icons'; 
import { useChatStore } from '../../stores/chatStore';
import React, { memo } from 'react';
import AudioPlayer from '../chat/AudioPlayer'; 

const getSenderColor = (name: string) => {
  const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#9b59b6', '#e67e22'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

interface Props {
  message: Message;
  isMine: boolean;
  senderName?: string; 
  showSenderName?: boolean;
}

const MessageBubbleComponent = ({ message, isMine, senderName, showSenderName }: Props) => { 
  const colorScheme = useColorScheme();
  const colors = theme[colorScheme ?? 'light'];
  const deleteMessage = useChatStore((state) => state.deleteMessage);

  const handleLongPress = () => {
    Alert.alert(
      "Delete Message?",
      "This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete for me", 
          style: "destructive", 
          onPress: () => deleteMessage(message.chatId, message.id) 
        },
      ]
    );
  };

  return (
    <Pressable onLongPress={handleLongPress} delayLongPress={500}> 
      <View style={[
        styles.container,
        isMine ? 
          { backgroundColor: colors.bubbleMe, alignSelf: 'flex-end', borderTopRightRadius: 2 } : 
          { backgroundColor: colors.bubbleThem, alignSelf: 'flex-start', borderTopLeftRadius: 2, borderWidth: 0.5, borderColor: colors.border }
      ]}>

        {showSenderName && senderName && !isMine && (
          <Text style={[styles.senderName, { color: getSenderColor(senderName) }]}>
            {senderName}
          </Text>
        )}

        {message.type === 'image' && message.image && (
          <Image 
            source={{ uri: message.image }} 
            style={styles.messageImage} 
            resizeMode="cover"
          />
        )}

        {message.type === 'audio' && message.audioUri ? (
          <AudioPlayer uri={message.audioUri} isMine={isMine} />
        ) : (
          message.content ? <Text style={[styles.text, { color: colors.text }]}>{message.content}</Text> : null
        )}

        {message.type === 'file' && message.metadata?.fileName && (
          <View style={styles.fileContainer}>
            <Ionicons name="document-outline" size={24} color={isMine ? "white" : "#00a884"} />
            <Text style={[styles.fileName, { color: colors.text }]} numberOfLines={1}>
              {message.metadata.fileName}
            </Text>
          </View>
        )}

        <View style={styles.footer}>
          <Text style={[styles.time, { color: colors.textSecondary }]}>
            {format(new Date(message.timestamp), 'HH:mm')}
          </Text>
          {isMine && (
            <View style={styles.statusIcon}>
              <MessageStatus status={message.status} size={15} />
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
};

const areEqual = (prevProps: Readonly<Props>, nextProps: Readonly<Props>) => {
  return (
    prevProps.message.id === nextProps.message.id &&
    prevProps.message.status === nextProps.message.status &&
    prevProps.senderName === nextProps.senderName && 
    prevProps.showSenderName === nextProps.showSenderName 
  );
};

export default memo(MessageBubbleComponent, areEqual);

const styles = StyleSheet.create({
  container: {
    maxWidth: '80%',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 4,
    marginHorizontal: 12,
  },
  text: {
    fontSize: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 2,
  },
  time: {
    fontSize: 11,
    marginLeft: 4,
  },
  statusIcon: {
    marginLeft: 4,
  },
  messageImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 4,
  },
  audioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    minWidth: 150,
  },
  waveformPlaceholder: {
    flex: 1,
    height: 2,
    backgroundColor: '#D1D7DB',
    marginHorizontal: 10,
  },
  audioDuration: {
    fontSize: 12,
    color: '#667781',
  },
  senderName: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  fileContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  fileName: { fontSize: 14, flex: 1 },
});