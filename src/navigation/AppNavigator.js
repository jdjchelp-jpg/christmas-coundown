import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { MainScreen } from '../screens/MainScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { useTheme } from '../context/ThemeContext';
import { useAudio } from '../hooks/useAudio';
import { useNotifications } from '../hooks/useNotifications';

const Drawer = createDrawerNavigator();

export const AppNavigator = () => {
    const { theme } = useTheme();
    useAudio();
    useNotifications();

    return (
        <NavigationContainer>
            <Drawer.Navigator
                screenOptions={{
                    headerShown: false,
                    drawerStyle: {
                        backgroundColor: theme.colors.background[0],
                        width: '80%',
                    },
                    drawerActiveTintColor: theme.colors.accent,
                    drawerInactiveTintColor: theme.colors.text,
                }}
            >
                <Drawer.Screen name="Countdown" component={MainScreen} />
                <Drawer.Screen name="Settings" component={SettingsScreen} />
            </Drawer.Navigator>
        </NavigationContainer>
    );
};
