import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function RnTextInputPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native TextInput</Text>
      <Text style={styles.subtitle}>
        Route: /rn-text-input. Open DevTools console to see focus/blur logs.
      </Text>
      <TextInput
        autoFocus={true}
        placeholder="Type here..."
        onFocus={() => console.log('[RN TextInput] onFocus - gained focus')}
        onBlur={() => console.log('[RN TextInput] onBlur - lost focus')}
        style={styles.input}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  input: {
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    maxWidth: 400,
  },
});
