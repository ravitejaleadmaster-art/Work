// import React, { useState } from 'react';
// import SignupScreen from './screens/SignupScreen';
// import WelcomeScreen from './screens/WelcomeScreen';

// export default function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   return isLoggedIn ? (
//     <WelcomeScreen />
//   ) : (
//     <SignupScreen onLoginSuccess={() => setIsLoggedIn(true)} />
//   );
// }
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}