import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ChatStackParamList } from '../navigation/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useChatStore } from '../stores/chatStore'; 
import { User } from '../types/user'; 
import Avatar from '../components/shared/Avatar'; 
import { Ionicons } from '@expo/vector-icons';

const MOCK_CONTACTS = [
  { id: '3', name: 'Alice Walker', status: 'Available', avatar: 'https://i.pravatar.cc/150?u=alice', phoneNumber: '111-111-1111' }, 
  { id: '4', name: 'Bob Marley', status: 'Hey there! I am using WhatsApp.', avatar: 'https://i.pravatar.cc/150?u=bob', phoneNumber: '222-222-2222' },
  { id: '5', name: 'Charlie Day', status: 'Busy', avatar: 'https://i.pravatar.cc/150?u=charlie', phoneNumber: '333-333-3333' }, 
  { id: '6', name: 'Diana Prince', status: 'On a call', avatar: 'https://i.pravatar.cc/150?u=diana', phoneNumber: '444-444-4444' },
  { id: '7', name: 'Ethan Hunt', status: 'In a meeting', avatar: 'https://i.pravatar.cc/150?u=ethan', phoneNumber: '555-555-5555' },
];

type SelectContactScreenProps = NativeStackScreenProps<ChatStackParamList, 'SelectContact'> & { 
  navigation: any; 
};

export default function SelectContactScreen({ navigation }: SelectContactScreenProps) {
  const [selectedParticipants, setSelectedParticipants] = useState<User[]>([]);
  const [isGroupMode, setIsGroupMode] = useState(false);
  const { chats, createChat } = useChatStore(); 

  useEffect(() => {
    navigation.setOptions({
      title: isGroupMode ? 'Add participants' : 'Select contact',
    });
  }, [isGroupMode, navigation]);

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
          <Text style={styles.groupButtonText}>New group</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={MOCK_CONTACTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isSelected = selectedParticipants.some(p => p.id === item.id);
          return (
            <TouchableOpacity style={styles.item} onPress={() => isGroupMode ? toggleParticipant(item) : handleSelectContact(item)}>
              <View style={styles.avatarContainer}>
                <Avatar uri={item.avatar} size={50} />
                {isGroupMode && isSelected && (
                  <View style={styles.checkBadge}>
                    <Ionicons name="checkmark" size={12} color="white" />
                  </View>
                )}
              </View>
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.status}>{item.status}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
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
  groupButtonText: { fontSize: 16, fontWeight: '600' },
  item: { flexDirection: 'row', padding: 15, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: '#E9EDEF' },
  avatarContainer: { position: 'relative' },
  checkBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#00a884',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  info: { marginLeft: 15, flex: 1 }, 
  name: { fontSize: 16, fontWeight: '600' },
  status: { color: '#667781', fontSize: 14, marginTop: 2 },
  fabNext: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#00a884',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
});