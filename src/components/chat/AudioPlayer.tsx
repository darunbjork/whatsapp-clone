import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';

interface AudioPlayerProps {
  uri: string;
  isMine: boolean;
}

export default function AudioPlayer({ uri, isMine }: AudioPlayerProps) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

    // ✅ Define the callback FIRST
  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis);
      setDuration(status.durationMillis || 0);
      setIsPlaying(status.isPlaying || false); 

      if (status.didJustFinish) {
        setIsPlaying(false);
        setPosition(0); 
      }
    }
  };

  async function playPauseSound() {
    if (!uri) return; 

    if (sound) {
      const status = await sound.getStatusAsync();
      if (status.isLoaded) {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      }
    } else {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false, 
          playsInSilentModeIOS: true, 
          shouldDuckAndroid: false, 
          playThroughEarpieceAndroid: false, 
        });
        
        const { sound: newSound, status: loadStatus } = await Audio.Sound.createAsync(
          { uri },
          { shouldPlay: true },
          onPlaybackStatusUpdate as (status: any) => void   // ✅ now defined
        );
        
        if (loadStatus.isLoaded) {
          setSound(newSound);
          setIsPlaying(true);
        }
      } catch (error) {
        console.error("Error loading or playing sound:", error);
      }
    }
  }

  useEffect(() => {
    return () => {
      sound?.unloadAsync();
    };
  }, [sound]);

  const formatTime = (millis: number): string => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const playPauseIcon = isPlaying ? "pause" : "play";

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={playPauseSound}>
        <Ionicons 
          name={playPauseIcon} 
          size={32} 
          color={isMine ? "white" : "#00a884"} 
        />
      </TouchableOpacity>
      
      <View style={styles.trackContainer}>
        <View style={styles.trackBackground}>
          <View style={[
            styles.trackProgress, 
            { width: `${(duration > 0 ? (position / duration) : 0) * 100}%`, 
              backgroundColor: isMine ? 'white' : '#00a884' }
          ]} />
        </View>
        <Text style={[styles.time, { color: isMine ? 'white' : '#667781' }]}>
          {formatTime(position)} / {formatTime(duration)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', width: 200, padding: 5 },
  trackContainer: { flex: 1, marginLeft: 10 },
  trackBackground: { height: 3, backgroundColor: 'rgba(0,0,0,0.1)', borderRadius: 2 },
  trackProgress: { height: 3, borderRadius: 2 },
  time: { fontSize: 10, marginTop: 4 }
});
