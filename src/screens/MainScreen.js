import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { GradientBackground } from '../components/GradientBackground';
import { Snowfall } from '../components/Snowfall';
import { Sparkles } from '../components/Sparkles';
import { CountdownTimer } from '../components/CountdownTimer';
import { RotatingQuotes } from '../components/RotatingQuotes';
import { SantaSleigh } from '../components/SantaSleigh';
import { GiftBoxes } from '../components/GiftBoxes';
import { ChristmasTree } from '../components/ChristmasTree';
import { Confetti } from '../components/Confetti';
import { ProgressCircle } from '../components/ProgressCircle';
import { useTheme } from '../context/ThemeContext';
import { useCountdown } from '../hooks/useCountdown';

export const MainScreen = () => {
    const navigation = useNavigation();
    const { theme } = useTheme();
    const { year, isChristmas } = useCountdown();

    return (
        <GradientBackground>
            <Snowfall />
            <Sparkles />
            <SantaSleigh />
            {isChristmas && <Confetti />}

            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <View style={styles.yearContainer}>
                        <Ionicons name="calendar-outline" size={24} color={theme.colors.text} />
                        <Text style={[styles.yearText, { color: theme.colors.text }]}>{year}</Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => navigation.openDrawer()}
                        style={styles.menuButton}
                        accessibilityLabel="Open menu"
                        accessibilityRole="button"
                    >
                        <Ionicons name="menu" size={32} color={theme.colors.text} />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <ProgressCircle />
                    <RotatingQuotes />
                    <CountdownTimer />
                    <ChristmasTree />
                </View>

                <GiftBoxes />
            </SafeAreaView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        zIndex: 20,
    },
    yearContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    yearText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    menuButton: {
        padding: 8,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
