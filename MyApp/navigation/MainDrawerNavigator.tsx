import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LeadsListScreen from '../screens/LeadsListScreen';
import LeadDetailScreen from '../screens/LeadDetailScreen';
import TasksScreen from '../screens/TasksScreen';
import WaChatScreen from '../screens/Workspace';
import CallSettingsScreen from '../screens/CallSettingsScreen';
import HelpScreen from '../screens/HelpScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import CustomDrawerContent from '../components/CustomDrawerContent';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function LeadsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#2C3E50' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { color: '#FFFFFF', fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="LeadsList"
        component={LeadsListScreen}
        options={{ title: 'Leads' }}
      />
      <Stack.Screen
        name="LeadDetail"
        component={LeadDetailScreen}
        options={{ title: 'Lead Detail' }}
      />
    </Stack.Navigator>
  );
}

export default function MainDrawerNavigator({ onLogout }: any) {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} onLogout={onLogout} />
      )}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#2C3E50',
          width: 280,
        },
        drawerLabelStyle: {
          color: '#FFFFFF',
        },
      }}
    >
      <Drawer.Screen
        name="Leads"
        component={LeadsStack}
        options={{ title: 'Leads' }}
      />
      <Drawer.Screen
        name="Tasks"
        component={TasksScreen}
        options={{ title: 'Tasks' }}
      />
      <Drawer.Screen
        name="Workspace"
        component={WaChatScreen}
        options={{ title: 'Work Space' }}
      />
      <Drawer.Screen
        name="CallSettings"
        component={CallSettingsScreen}
        options={{ title: 'Call Settings' }}
      />
      <Drawer.Screen
        name="Help"
        component={HelpScreen}
        options={{ title: 'Help' }}
      />
      <Drawer.Screen
        name="ChangePassword"
        component={ChangePasswordScreen}
        options={{ title: 'Change Password' }}
      />
    </Drawer.Navigator>
  );
}