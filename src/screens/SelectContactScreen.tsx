import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ChatStackParamList } from '../navigation/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useChatStore } from '../stores/chatStore'; // Import useChatStore separately
import { User } from '../types/user'; // Import User from the central types/user.ts
import Avatar from '../components/shared/Avatar'; 
import { Ionicons } from '@expo/vector-icons';

const MOCK_CONTACTS = [
  { id: '3', name: 'Alice Walker', status: 'Available', avatar: 'https://i.pravatar.cc/150?u=alice', phoneNumber: '111-111-1111' }, // Added phoneNumber
  { id: '4', name: 'Bob Marley', status: 'Hey there! I am using WhatsApp.', avatar: 'https://i.pravatar.cc/150?u=bob', phoneNumber: '222-222-2222' }, // Added phoneNumber
  { id: '5', name: 'Charlie Day', status: 'Busy', avatar: 'https://i.pravatar.cc/150?u=charlie', phoneNumber: '333-333-3333' }, // Added phoneNumber
  { id: '6', name: 'Diana Prince', status: 'On a call', avatar: 'https://i.pravatar.cc/150?u=diana', phoneNumber: '444-444-4444' }, // Added phoneNumber
  { id: '7', name: 'Ethan Hunt', status: 'In a meeting', avatar: 'https://i.pravatar.cc/150?u=ethan', phoneNumber: '555-555-5555' }, // Added phoneNumber
];

type SelectContactScreenProps = NativeStackScreenProps<ChatStackParamList, 'SelectContact'> & { 
  navigation: any; 
};

export default function SelectContactScreen({ navigation }: SelectContactScreenProps) {
  const [selectedParticipants, setSelectedParticipants] = useState<User[]>([]);
  const [isGroupMode, setIsGroupMode] = useState(false);

  const toggleParticipant = (contact: User) => {
    setSelectedParticipants((prevSelected) => {
      if (prevSelected.some(p => p.id === contact.id)) {
        return prevSelected.filter(p => p.id !== contact.id);
      } else {
        return [...prevSelected, contact];
      }
    });
  };

  const handleSelectContact = (contact: typeof MOCK_CONTACTS[0]) => {
    const myUserId = 'me'; 

    const selectedContactUser: User = {
        id: contact.id,
        name: contact.name || 'Unknown',
        avatar: contact.avatar,
        phoneNumber: contact.phoneNumber || '', 
        status: contact.status || '' 
    };

    const myUser: User = {
        id: myUserId,
        name: 'Me',
        phoneNumber: '000', 
        avatar: 'https://i.pravatar.cc/150?u=me', 
        status: 'Available' 
    };

    const existingChat = useChatStore.getState().chats.find(c => 
        c.type === 'individual' && 
        c.participants.some((p: User) => p.id === contact.id) && 
        c.participants.some((p: User) => p.id === myUserId)
    );

    if (existingChat) {
      navigation.replace('ChatDetail', { chatId: existingChat.id, name: contact.name });
    } else {
      const newChatId = Date.now().toString();
      useChatStore.getState().createChat({
        id: newChatId,
        name: contact.name,
        avatar: contact.avatar, 
        participants: [selectedContactUser, myUser], 
        lastMessage: undefined, 
        unreadCount: 0, 
        type: 'individual', 
      });
      navigation.replace('ChatDetail', { chatId: newChatId, name: contact.name });
    }
  };

  const handleNext = () => {
    navigation.navigate('CreateGroup', { participants: selectedParticipants });
  };

  return (
    <View style={styles.container}>
      {!isGroupMode && (
        <TouchableOpacity 
          style={styles.groupButton} 
          onPress={() => setIsGroupMode(true)}
        >
          <View style={styles.groupIconCircle}>
            <Ionicons name="people" size={24} color="white" /> 
          </View>
          <Text style={styles.groupButtonText}>New Group</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={MOCK_CONTACTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.item} 
            onPress={() => isGroupMode ? toggleParticipant(item) : handleSelectContact(item)}
          >
            <Avatar uri={item.avatar} size={50} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>
            {isGroupMode && (
              <Ionicons 
                name={selectedParticipants.some(p => p.id === item.id) ? "checkbox" : "square-outline"} 
                size={24} 
                color="#00a884" 
              />
            )}
          </TouchableOpacity>
        )}
      />

      {isGroupMode && selectedParticipants.length > 0 && (
        <TouchableOpacity style={styles.fabNext} onPress={handleNext}>
          <Ionicons name="arrow-forward" size={28} color="white" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  item: { flexDirection: 'row', padding: 15, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: '#E9EDEF' },
  info: { marginLeft: 15, flex: 1 }, 
  name: { fontSize: 16, fontWeight: '600' },
  status: { color: '#667781', fontSize: 14, marginTop: 2 },
  groupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E9EDEF',
    backgroundColor: '#f0f2f5', 
  },
  groupIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#00a884',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  groupButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000', 
  },
  fabNext: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#00a884', 
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});