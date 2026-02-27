import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LeadDetailScreen({ route }: any) {
  const { lead } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{lead.name}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>{lead.status}</Text>

        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{lead.phone}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f4f6f9' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
    elevation: 3,
  },
  label: { color: '#888', marginTop: 10 },
  value: { fontSize: 18, fontWeight: '600' },
});