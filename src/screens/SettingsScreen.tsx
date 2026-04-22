import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import * as ImagePicker from 'expo-image-picker'; 
import { useUserStore } from '../stores/userStore';
import Avatar from '../components/shared/Avatar';
import { Ionicons } from '@expo/vector-icons';
// import { theme } from '../theme'; 


function SettingItem({ icon, title, subtitle }: { icon: React.ComponentProps<typeof Ionicons>['name'], title: string, subtitle: string }) {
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

export default function SettingsScreen() {
  const { name, status, avatar, updateProfile } = useUserStore();

  const pickProfileImage = async () => {
    const { status: mediaLibraryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (mediaLibraryStatus !== 'granted') {
      alert('Permission to access media library is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, 
      allowsEditing: true,
      aspect: [1, 1], 
      quality: 0.5,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      updateProfile({ avatar: result.assets[0].uri });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={pickProfileImage} style={styles.avatarContainer}>
          <Avatar uri={avatar} size={80} />
          <View style={styles.cameraIconBadge}>
            <Ionicons name="camera" size={18} color="white" />
          </View>
        </Pressable>
        
        <View style={styles.headerInfo}>
          <TextInput 
            style={styles.nameInput} 
            value={name} 
            onChangeText={(text) => updateProfile({ name: text })}
            placeholder="Your Name"
          />

          <TextInput 
            style={styles.statusInput} 
            value={status} 
            onChangeText={(text) => updateProfile({ status: text })}
            placeholder="Status"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About and Phone Number</Text>
        <View style={styles.item}>
          <View style={styles.itemText}>
            <TextInput 
              style={styles.itemTitle}
              value={status} 
              onChangeText={(text) => updateProfile({ status: text })}
              placeholder="Your Status" 
            />
            <Text style={styles.itemSubtitle}>April 22, 2026</Text> 
          </View>
          <Ionicons name="pencil" size={20} color="#00a884" /> 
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' }, 
  header: { flexDirection: 'row', padding: 20, backgroundColor: 'white', alignItems: 'center', marginBottom: 20 },
  headerInfo: { marginLeft: 15, flex: 1 },
  nameInput: { fontSize: 20, fontWeight: 'bold', color: '#111B21' },
  statusInput: { fontSize: 14, color: '#667781', marginTop: 4 },
  section: { backgroundColor: 'white', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#E9EDEF', marginBottom: 20 }, 
  item: { flexDirection: 'row', padding: 15, alignItems: 'center' },
  icon: { marginRight: 20 },
  itemText: { flex: 1 },
  itemTitle: { fontSize: 16, color: '#111B21' },
  itemSubtitle: { fontSize: 13, color: '#667781', marginTop: 2 },

  avatarContainer: {
    position: 'relative',
  },
  cameraIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#00a884',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#667781',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
});
