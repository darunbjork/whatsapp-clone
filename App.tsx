import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, StatusBar } from 'react-native';
import { theme } from './src/theme';

export default function App() {
  const activeTheme = theme.light;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: activeTheme.background }]}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <Text style={[styles.title, { color: activeTheme.primary }]}>
          WhatsApp Clone
        </Text>
        <Text style={[styles.subtitle, { color: activeTheme.textSecondary }]}>
          Day 1: Environment & Theme Setup Complete
        </Text>
        <View style={[styles.testBox, { backgroundColor: activeTheme.accent }]}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Theme Color Test</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.m,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: theme.spacing.s,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: theme.spacing.l,
  },
  testBox: {
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    width: '80%',
    alignItems: 'center',
  },
});