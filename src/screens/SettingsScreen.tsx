import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { useUserStore } from '../stores/userStore';
import Avatar from '../components/shared/Avatar';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

export default function SettingsScreen() {
  const { name, status, avatar, updateProfile } = useUserStore();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar uri={avatar} size={80} />
        <View style={styles.headerInfo}>
          <TextInput 
            style={styles.nameInput} 
            value={name} 
            onChangeText={(text) => updateProfile({ name: text })}
          />
          <TextInput 
            style={styles.statusInput} 
            value={status} 
            onChangeText={(text) => updateProfile({ status: text })}
          />
        </View>
      </View>

      <View style={styles.section}>
        <SettingItem icon="key" title="Account" subtitle="Privacy, security, change number" />
        <SettingItem icon="chatbubble-ellipses" title="Chats" subtitle="Theme, wallpapers, chat history" />
        <SettingItem icon="notifications" title="Notifications" subtitle="Message, group & call tones" />
        <SettingItem icon="help-circle" title="Help" subtitle="Help center, contact us, privacy policy" />
      </View>
    </ScrollView>
  );
}

function SettingItem({ icon, title, subtitle }: { icon: any, title: string, subtitle: string }) {
  return (
    <Pressable style={styles.item}>
      <Ionicons name={icon} size={24} color="#667781" style={styles.icon} />
      <View style={styles.itemText}>
        <Text style={styles.itemTitle}>{title}</Text>
        <Text style={styles.itemSubtitle}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  header: { flexDirection: 'row', padding: 20, backgroundColor: 'white', alignItems: 'center', marginBottom: 20 },
  headerInfo: { marginLeft: 15, flex: 1 },
  nameInput: { fontSize: 20, fontWeight: 'bold', color: '#111B21' },
  statusInput: { fontSize: 14, color: '#667781', marginTop: 4 },
  section: { backgroundColor: 'white', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#E9EDEF' },
  item: { flexDirection: 'row', padding: 15, alignItems: 'center' },
  icon: { marginRight: 20 },
  itemText: { flex: 1 },
  itemTitle: { fontSize: 16, color: '#111B21' },
  itemSubtitle: { fontSize: 13, color: '#667781', marginTop: 2 },
});