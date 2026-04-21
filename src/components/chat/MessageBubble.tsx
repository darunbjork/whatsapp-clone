import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { format } from 'date-fns';
import { Message } from '../../types/message';
import { theme } from '../../theme';

interface Props {
  message: Message;
  isMine: boolean;
}

export default function MessageBubble({ message, isMine }: Props) {
  return (
    <View style={[
      styles.container, 
      isMine ? styles.myBubble : styles.theirBubble
    ]}>
      <Text style={styles.text}>{message.content}</Text>
      <View style={styles.footer}>
        <Text style={styles.time}>
          {format(new Date(message.timestamp), 'HH:mm')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: '80%',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 4,
    marginHorizontal: 12,
  },
  myBubble: {
    alignSelf: 'flex-end',
    backgroundColor: theme.light.bubbleSent,
    borderTopRightRadius: 2,
  },
  theirBubble: {
    alignSelf: 'flex-start',
    backgroundColor: theme.light.bubbleReceived,
    borderTopLeftRadius: 2,
    borderWidth: 0.5,
    borderColor: '#E9EDEF',
  },
  text: {
    fontSize: 16,
    color: '#111B21',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 2,
  },
  time: {
    fontSize: 11,
    color: '#667781',
    marginLeft: 4,
  },
});