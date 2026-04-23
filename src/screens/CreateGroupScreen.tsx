import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../navigation/types';
import { useChatStore, User } from '../stores/chatStore'; // Assuming User and useChatStore are available
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/shared/Avatar'; // Assuming Avatar component is available

type Props = NativeStackScreenProps<ChatStackParamList, 'CreateGroup'>;

export default function CreateGroupScreen({ route, navigation }: Props) {
  const { participants } = route.params;
  const [groupName, setGroupName] = useState('');
  const { createChat } = useChatStore();

  const handleCreateGroup = () => {
    if (!groupName.trim()) return;

    const newGroupId = `g${Date.now()}`;
    // Ensure myUser conforms to the User type, including phoneNumber and avatar.
    // The error implies chatStore.User might be missing phoneNumber, but user.ts requires it.
    // The provided code now includes phoneNumber and avatar, aligning with user.ts requirements.
    const myUser: User = { 
      id: 'me', 
      name: 'Me', 
      phoneNumber: '000', // Provided as per user's code, assuming this is acceptable
      avatar: 'https://i.pravatar.cc/150?u=me' // Added avatar
    }; 

    createChat({
      id: newGroupId,
      name: groupName,
      type: 'group',
      participants: [...participants, myUser],
      unreadCount: 0,
      lastMessage: undefined, // No last message initially
      groupAdmin: myUser.id, // The creator is the admin
    });

    // Reset stack to the new chat
    navigation.popToTop();
    navigation.navigate('ChatDetail', { chatId: newGroupId, name: groupName });
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <TouchableOpacity style={styles.iconPlaceholder}>
          <Ionicons name="camera" size={32} color="#667781" />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Group name"
          value={groupName}
          onChangeText={setGroupName}
          autoFocus
          placeholderTextColor="#888" // Ensure placeholder text color is set
        />
      </View>

      <Text style={styles.participantCount}>
        Participants: {participants.length}
      </Text>

      <FlatList
        data={participants}
        keyExtractor={(item) => item.id}
        horizontal
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.participantItem}>
            <Avatar uri={item.avatar} size={50} />
            {/* Safely access item.name, providing a fallback 'User' if undefined */}
            <Text style={styles.participantName} numberOfLines={1}>{(item.name || 'User').split(' ')[0]}</Text>
          </View>
        )}
      />

      <TouchableOpacity 
        style={[styles.fab, !groupName.trim() && styles.fabDisabled]} // Use trim() to check if groupName is only whitespace
        onPress={handleCreateGroup}
        disabled={!groupName.trim()} // Disable if groupName is empty or whitespace
      >
        <Ionicons name="checkmark" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  headerSection: { flexDirection: 'row', padding: 20, alignItems: 'center' },
  iconPlaceholder: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#DFE5E7', justifyContent: 'center', alignItems: 'center' },
  input: { flex: 1, marginLeft: 20, fontSize: 18, borderBottomWidth: 2, borderBottomColor: '#00a884', paddingBottom: 5 },
  participantCount: { paddingHorizontal: 20, color: '#667781', fontWeight: '600', marginBottom: 10 },
  listContent: { paddingHorizontal: 15, paddingBottom: 10 }, // Added paddingBottom for better spacing
  participantItem: { alignItems: 'center', marginRight: 20, width: 60 },
  participantName: { fontSize: 12, marginTop: 5, color: '#667781' },
  fab: { position: 'absolute', bottom: 30, right: 30, width: 60, height: 60, borderRadius: 30, backgroundColor: '#00a884', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  fabDisabled: { backgroundColor: '#99d4c7' }
});
