import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import {
  DrawerNavigationProp,
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';

interface CustomDrawerContentProps extends DrawerContentComponentProps {
  onLogout: () => void;
}

export default function CustomDrawerContent({
  navigation,
  onLogout,
}: CustomDrawerContentProps) {
  const handleLogout = () => {
    onLogout();
  };

  const menuItems = [
    { label: 'Leads', screen: 'Leads' },
    { label: 'Tasks', screen: 'Tasks' },
    { label: 'Work Space', screen: 'Workspace' },
    { label: 'Call Settings', screen: 'CallSettings' },
    { label: 'Help', screen: 'Help' },
    { label: 'Change Password', screen: 'ChangePassword' },
  ];

  return (
    <DrawerContentScrollView style={styles.container}>
      {/* User Details Header */}
      <View style={styles.headerSection}>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Admin</Text>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Text style={styles.menuItemText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C3E50',
  },
  headerSection: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#34495E',
  },
  userInfo: {
    alignItems: 'flex-start',
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  menuSection: {
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  menuItem: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#34495E',
  },
  menuItemText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  logoutSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#34495E',
  },
  logoutButton: {
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  logoutText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});
