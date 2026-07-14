import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useAppTheme } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import { ShopProvider } from './src/context/ShopContext';
import AppNavigator from './src/navigation/AppNavigator';
import Toast from './src/components/Toast';

function AppContent() {
  const { isDark } = useAppTheme();
  return (
    <AuthProvider>
      <ShopProvider>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <AppNavigator />
        <Toast />
      </ShopProvider>
    </AuthProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider><AppContent /></ThemeProvider>
    </SafeAreaProvider>
  );
}
