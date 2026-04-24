import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../navigation/types';
import { useChatStore } from '../stores/chatStore';
import { User } from '../types/user';
import Avatar from '../components/shared/Avatar';
import { Ionicons } from '@expo/vector-icons';

const MOCK_CONTACTS: User[] = [
  { id: '3', name: 'Alice Walker', avatar: 'https://i.pravatar.cc/150?u=alice', phoneNumber: '111-111-1111', status: 'Available' },
  { id: '4', name: 'Bob Marley', avatar: 'https://i.pravatar.cc/150?u=bob', phoneNumber: '222-222-2222', status: 'Hey there! I am using WhatsApp.' },
  { id: '5', name: 'Charlie Day', avatar: 'https://i.pravatar.cc/150?u=charlie', phoneNumber: '333-333-3333', status: 'Busy' },
  { id: '6', name: 'Diana Prince', avatar: 'https://i.pravatar.cc/150?u=diana', phoneNumber: '444-444-4444', status: 'On a call' },
  { id: '7', name: 'Ethan Hunt', avatar: 'https://i.pravatar.cc/150?u=ethan', phoneNumber: '555-555-5555', status: 'In a meeting' },
];

type Props = NativeStackScreenProps<ChatStackParamList, 'SelectContact'>;

export default function SelectContactScreen({ navigation }: Props) {
  const [selectedParticipants, setSelectedParticipants] = useState<User[]>([]);
  const [isGroupMode, setIsGroupMode] = useState(false);
  const { chats, createChat } = useChatStore();
  const myUser: User = { id: 'me', name: 'Me', phoneNumber: '000', avatar: 'https://i.pravatar.cc/150?u=me', status: 'Available' };

  useEffect(() => {
    navigation.setOptions({
      title: isGroupMode ? 'Add participants' : 'Select contact',
    });
  }, [isGroupMode, navigation]);

  const startOneOnOneChat = (contact: User) => {
    const existingChat = chats.find(
      (c) =>
        c.type === 'individual' &&
        c.participants.some((p) => p.id === contact.id) &&
        c.participants.some((p) => p.id === myUser.id)
    );

    if (existingChat) {
      navigation.replace('ChatDetail', { chatId: existingChat.id, name: contact.name });
    } else {
      const newChatId = Date.now().toString();
      createChat({
        id: newChatId,
        name: contact.name,
        avatar: contact.avatar,
        participants: [contact, myUser],
        type: 'individual',
        unreadCount: 0,
      });
      navigation.replace('ChatDetail', { chatId: newChatId, name: contact.name });
    }
  };

  const toggleParticipant = (contact: User) => {
    setSelectedParticipants((prev) =>
      prev.some((p) => p.id === contact.id)
        ? prev.filter((p) => p.id !== contact.id)
        : [...prev, contact]
    );
  };

  const handleNext = () => {
    if (selectedParticipants.length === 0) {
      Alert.alert('Select at least one participant');
      return;
    }
    navigation.navigate('CreateGroup', { participants: selectedParticipants });
  };

  const renderContactItem = ({ item }: { item: User }) => {
    const isSelected = selectedParticipants.some((p) => p.id === item.id);
    return (
      <TouchableOpacity
        style={styles.contactItem}
        onPress={() => (isGroupMode ? toggleParticipant(item) : startOneOnOneChat(item))}
      >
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
          <Text style={styles.status}>{item.status || 'Hey there! I am using WhatsApp'}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {!isGroupMode && (
        <TouchableOpacity
          style={styles.groupButton}
          onPress={() => {
            console.log('New group pressed');
            setIsGroupMode(true);
          }}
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
        renderItem={renderContactItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  groupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: 'red',  
    borderBottomWidth: 0.5,
    borderBottomColor: '#E9EDEF',
    minHeight: 70,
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
    color: '#111B21',
  },
  listContent: {
    paddingBottom: 100,
  },
  contactItem: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E9EDEF',
  },
  avatarContainer: {
    position: 'relative',
  },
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
  info: {
    marginLeft: 15,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111B21',
  },
  status: {
    color: '#667781',
    fontSize: 14,
    marginTop: 2,
  },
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
