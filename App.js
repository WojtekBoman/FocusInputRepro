import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import RnTextInputPage from './screens/RnTextInputPage';
import LiveMarkdownPage from './screens/LiveMarkdownPage';

const Stack = createStackNavigator();

const linking = {
  prefixes: ['/'],
  config: {
    screens: {
      Home: '',
      RnTextInput: 'rn-text-input',
      LiveMarkdown: 'live-markdown',
    },
  },
};

function HomeScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Focus Input Repro</Text>
      <Text style={styles.subtitle}>
        Minimal repro for focus/blur issues. Each route has an autofocused input.
      </Text>
      <Text style={styles.versions}>
        @react-navigation/native: 7.1.33{'\n'}
        @react-navigation/native-stack: 7.14.2{'\n'}
        @react-navigation/stack: 7.7.2
      </Text>
      <View style={styles.linkGroup}>
        <Pressable
          style={styles.link}
          onPress={() => navigation.navigate('RnTextInput')}
        >
          <Text style={styles.linkText}>/rn-text-input</Text>
          <Text style={styles.linkHint}>React Native TextInput</Text>
        </Pressable>
        <Pressable
          style={styles.link}
          onPress={() => navigation.navigate('LiveMarkdown')}
        >
          <Text style={styles.linkText}>/live-markdown</Text>
          <Text style={styles.linkHint}>@expensify/react-native-live-markdown</Text>
        </Pressable>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#2196F3' },
          headerTintColor: '#fff',
          headerBackVisible: true,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Focus Input Repro' }}
        />
        <Stack.Screen
          name="RnTextInput"
          component={RnTextInputPage}
          options={{ title: 'RN TextInput' }}
        />
        <Stack.Screen
          name="LiveMarkdown"
          component={LiveMarkdownPage}
          options={{ title: 'Live Markdown' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    lineHeight: 24,
  },
  versions: {
    fontSize: 12,
    color: '#888',
    marginBottom: 24,
  },
  linkGroup: {
    gap: 12,
  },
  link: {
    padding: 16,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2196F3',
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976D2',
  },
  linkHint: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});
