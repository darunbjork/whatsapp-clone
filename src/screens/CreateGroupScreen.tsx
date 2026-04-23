import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChatStackParamList } from '../navigation/types';
import { User } from '../stores/chatStore'; 
import Avatar from '../components/shared/Avatar'; 
import { Ionicons } from '@expo/vector-icons';

type CreateGroupScreenProps = NativeStackScreenProps<ChatStackParamList, 'CreateGroup'>;

export default function CreateGroupScreen({ route, navigation }: CreateGroupScreenProps) {
  const { participants } = route.params;
  const [groupName, setGroupName] = useState('');
  const [groupIcon, setGroupIcon] = useState<string | undefined>(undefined); 

  const handleCreateGroup = () => {
    console.log('Creating group:', groupName, 'with participants:', participants.map(p => p.name).join(', '));
    alert('Group creation not implemented yet!');
    navigation.navigate('ChatList'); 
  };

  const handleSelectIcon = () => {
    alert('Group icon selection not implemented yet!');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleSelectIcon} style={styles.iconPlaceholder}>
          {groupIcon ? (
            <Avatar uri={groupIcon} size={70} />
          ) : (
            <Ionicons name="camera" size={40} color="#888" />
          )}
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Group Name"
          value={groupName}
          onChangeText={setGroupName}
          placeholderTextColor="#888"
        />
      </View>
      <Text style={styles.participantsLabel}>
        Participants: {participants.length}
      </Text>
      <FlatList
        data={participants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.participantItem}>
            <Avatar uri={item.avatar} size={40} />
            <Text style={styles.participantName}>{item.name}</Text>
          </View>
        )}
        ListFooterComponent={() => (
          <TouchableOpacity 
            style={[styles.createButton, (!groupName.trim() || participants.length < 2) && styles.disabledButton]} 
            onPress={handleCreateGroup} 
            disabled={!groupName.trim() || participants.length < 2}
          >
            <Text style={styles.createButtonText}>Create Group</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 15 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E9EDEF',
  },
  iconPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#f0f2f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: '#000',
  },
  participantsLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#667781',
  },
  participantItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  participantName: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 15,
  },
  createButton: {
    backgroundColor: '#00a884',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 30,
  },
  createButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#a0dcd0',
  },
});
