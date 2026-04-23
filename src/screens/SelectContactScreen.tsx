import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ChatStackParamList } from '../navigation/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useChatStore, User } from '../stores/chatStore';
import Avatar from '../components/shared/Avatar'; 
import { Ionicons } from '@expo/vector-icons';

const MOCK_CONTACTS = [
  { id: '3', name: 'Alice Walker', status: 'Available', avatar: 'https://i.pravatar.cc/150?u=alice' },
  { id: '4', name: 'Bob Marley', status: 'Hey there! I am using WhatsApp.', avatar: 'https://i.pravatar.cc/150?u=bob' },
  { id: '5', name: 'Charlie Day', status: 'Busy', avatar: 'https://i.pravatar.cc/150?u=charlie' },
  { id: '6', name: 'Diana Prince', status: 'On a call', avatar: 'https://i.pravatar.cc/150?u=diana' },
  { id: '7', name: 'Ethan Hunt', status: 'In a meeting', avatar: 'https://i.pravatar.cc/150?u=ethan' },
];

type SelectContactScreenProps = NativeStackScreenProps<ChatStackParamList, 'SelectContact'> & { 
  navigation: any; 
};

export default function SelectContactScreen({ navigation }: SelectContactScreenProps) {
  const [selectedParticipants, setSelectedParticipants] = useState<User[]>([]);
  const [isGroupMode, setIsGroupMode] = useState(false);
  const { createChat } = useChatStore();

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