import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function CallSettingsScreen({ navigation }: any) {
  React.useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: 'Call Settings',
      headerLeft: () => (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      ),
      headerStyle: { backgroundColor: '#2C3E50' },
      headerTintColor: '#FFFFFF',
      headerTitleStyle: { color: '#FFFFFF', fontWeight: '600' },
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Call Settings</Text>
      <Text style={styles.subtitle}>Configure your call preferences</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  backButton: {
    paddingLeft: 16,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7F8C8D',
  },
});
