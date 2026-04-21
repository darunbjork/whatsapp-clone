import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

export default function StatusScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Status Updates</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.light.background },
  text: { fontSize: 18, color: theme.light.text }
});