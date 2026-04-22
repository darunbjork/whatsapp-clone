import React, {  } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ChatStackParamList } from '../navigation/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useChatStore, User } from '../stores/chatStore';
import Avatar from '../components/shared/Avatar'; 

const MOCK_CONTACTS = [
  { id: '3', name: 'Alice Walker', status: 'Available', avatar: 'https://i.pravatar.cc/150?u=alice' },
  { id: '4', name: 'Bob Marley', status: 'Hey there! I am using WhatsApp.', avatar: 'https://i.pravatar.cc/150?u=bob' },
  { id: '5', name: 'Charlie Day', status: 'Busy', avatar: 'https://i.pravatar.cc/150?u=charlie' },
];

type SelectContactScreenProps = NativeStackScreenProps<ChatStackParamList, 'SelectContact'> & { 
  navigation: any; 
};

export default function SelectContactScreen({ navigation }: SelectContactScreenProps) {
  const { chats, createChat } = useChatStore();

  const handleSelectContact = (contact: typeof MOCK_CONTACTS[0]) => {
    const myUserId = 'me'; 

    const existingChat = chats.find(c => 
        c.type === 'individual' && 
        c.participants.some((p: User) => p.id === contact.id) && 
        c.participants.some((p: User) => p.id === myUserId)
    );

    if (existingChat) {
      navigation.replace('ChatDetail', { chatId: existingChat.id, name: contact.name });
    } else {
      const newChatId = Date.now().toString();
      createChat({
        id: newChatId,
        name: contact.name,
        avatar: contact.avatar, 
        participants: [{
          id: contact.id, name: contact.name, avatar: contact.avatar,
          phoneNumber: ''
        }, {
          id: myUserId, name: 'Me',
          phoneNumber: ''
        }], 
        lastMessage: undefined, 
        unreadCount: 0, 
        type: 'individual', 
      });
      navigation.replace('ChatDetail', { chatId: newChatId, name: contact.name });
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_CONTACTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => handleSelectContact(item)}>
            <Avatar uri={item.avatar} size={50} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  item: { flexDirection: 'row', padding: 15, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: '#E9EDEF' },
  info: { marginLeft: 15 },
  name: { fontSize: 16, fontWeight: '600' },
  status: { color: '#667781', fontSize: 14, marginTop: 2 },
});