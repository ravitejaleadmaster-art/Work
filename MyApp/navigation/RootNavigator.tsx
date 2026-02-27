import React, { useState } from 'react';
import AuthNavigator from './AuthNavigator';
import MainDrawerNavigator from './MainDrawerNavigator';

export default function RootNavigator() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return isAuthenticated ? (
    <MainDrawerNavigator onLogout={() => setIsAuthenticated(false)} />
  ) : (
    <AuthNavigator onLogin={() => setIsAuthenticated(true)} />
  );
}