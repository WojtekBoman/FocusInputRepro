import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MarkdownTextInput, parseExpensiMark } from '@expensify/react-native-live-markdown';
import { StatusBar } from 'expo-status-bar';

export default function LiveMarkdownPage() {
  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Markdown TextInput</Text>
      <Text style={styles.subtitle}>
        Route: /live-markdown. Open DevTools console to see focus/blur logs.
      </Text>
      <MarkdownTextInput
        value={text}
        onChangeText={setText}
        parser={parseExpensiMark}
        autoFocus={true}
        placeholder="Type here..."
        onFocus={() => console.log('[MarkdownTextInput] onFocus - gained focus')}
        onBlur={() => console.log('[MarkdownTextInput] onBlur - lost focus')}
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
