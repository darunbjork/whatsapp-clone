import { View, Text, StyleSheet, Image, useColorScheme } from 'react-native';
import { format } from 'date-fns';
import { Message } from '../../types/message';
import { theme } from '../../theme';
import MessageStatus from './MessageStatus';

interface Props {
  message: Message;
  isMine: boolean;
}

export default function MessageBubble({ message, isMine }: Props) {
  const colorScheme = useColorScheme();
  const colors = theme[colorScheme ?? 'light'];

  return (
    <View style={[
      styles.container, 
      isMine ? 
        { backgroundColor: colors.bubbleMe, alignSelf: 'flex-end', borderTopRightRadius: 2 } : 
        { backgroundColor: colors.bubbleThem, alignSelf: 'flex-start', borderTopLeftRadius: 2, borderWidth: 0.5, borderColor: colors.border }
    ]}>
      {message.type === 'image' && message.image && (
        <Image 
          source={{ uri: message.image }} 
          style={styles.messageImage} 
          resizeMode="cover"
        />
      )}
      {message.content ? <Text style={[styles.text, { color: colors.text }]}>{message.content}</Text> : null}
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
});