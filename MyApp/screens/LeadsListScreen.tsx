import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const dummyLeads = [
  { id: '1', name: 'John Doe', status: 'New', phone: '9876543210' },
  { id: '2', name: 'Jane Smith', status: 'Hot', phone: '9998887777' },
  { id: '3', name: 'Alex Johnson', status: 'Won', phone: '8887776666' },
];

export default function LeadsListScreen({ navigation }: any) {
  const totalLeads = dummyLeads.length;

  React.useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: '',
      headerLeft: () => (
        <TouchableOpacity
          style={styles.hamburger}
          onPress={() => navigation.toggleDrawer()}
        >
          <Text style={styles.hamburgerIcon}>☰</Text>
        </TouchableOpacity>
      ),
      headerStyle: { backgroundColor: '#2C3E50' },
      headerTintColor: '#FFFFFF',
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.headerTitle}>New Leads</Text>
        <Text style={styles.leadCount}>{totalLeads} Records</Text>
      </View>

      <FlatList
        data={dummyLeads}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('LeadDetail', { lead: item })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.name}>{item.name}</Text>
              <View style={styles.stageBadge}>
                <Text style={styles.stageText}>NEW</Text>
              </View>
            </View>
            <Text style={styles.status}>{item.status} Lead Stage</Text>
            <Text style={styles.phone}>Next Follow Up</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f2f4f7' },
  hamburger: {
    paddingLeft: 12,
    paddingRight: 12,
    justifyContent: 'center',
  },
  hamburgerIcon: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '300',
  },
  headerSection: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  leadCount: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: { fontSize: 18, fontWeight: '600', color: '#2C3E50' },
  stageBadge: {
    backgroundColor: '#FFC107',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  stageText: {
    color: '#2C3E50',
    fontWeight: '700',
    fontSize: 12,
  },
  status: { color: '#E74C3C', marginTop: 4, fontWeight: '600' },
  phone: { marginTop: 4, color: '#95A5A6', fontSize: 13 },
});