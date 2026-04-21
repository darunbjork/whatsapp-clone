import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';

interface Props {
  uri?: string;
  size?: number;
}

export default function Avatar({ uri, size = 50 }: Props) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      {uri ? (
        <Image 
          source={{ uri }} 
          style={{ width: size, height: size, borderRadius: size / 2 }}
          transition={200} // * Smooth fade-in
        />
      ) : (
        <Ionicons name="person" size={size * 0.6} color="white" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#DFE5E7',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});