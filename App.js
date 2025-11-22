import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from './src/context/ThemeContext';
import { SettingsProvider } from './src/context/SettingsContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
    return (
        <SettingsProvider>
            <ThemeProvider>
                <StatusBar style="light" />
                <AppNavigator />
            </ThemeProvider>
        </SettingsProvider>
    );
}
