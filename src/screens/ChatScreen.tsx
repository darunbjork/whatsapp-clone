import React from 'react';
import { StyleSheet, ImageBackground, SafeAreaView } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../navigation/types';
import { MOCK_MESSAGES } from '../utils/mockData';
import MessageBubble from '../components/chat/MessageBubble';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatDetail'>;

export default function ChatScreen({ route }: Props) {
  // Using the same type-safety bypass for consistency
  const List = FlashList as any;

  return (
    <ImageBackground 
      source={{ uri: 'https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png' }} 
      style={styles.background}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <List
          data={MOCK_MESSAGES}
          renderItem={({ item }: any) => (
            <MessageBubble 
              message={item} 
              isMine={item.senderId === 'me'} 
            />
          )}
          keyExtractor={(item: any) => item.id}
          estimatedItemSize={60}
          contentContainerStyle={styles.listContent}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E5DDD5',
  },
  listContent: {
    paddingVertical: 10,
  },
});