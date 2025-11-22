import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useQuotes } from '../hooks/useQuotes';
import { useTheme } from '../context/ThemeContext';

export const RotatingQuotes = () => {
    const quote = useQuotes();
    const { theme } = useTheme();

    return (
        <View style={styles.container}>
            <Animated.View
                key={quote} // Key change triggers animation
                entering={FadeIn.duration(1000)}
                exiting={FadeOut.duration(1000)}
                style={styles.quoteContainer}
            >
                <Text style={[styles.text, { color: theme.colors.text }]}>
                    "{quote}"
                </Text>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 100, // Fixed height to prevent jumping
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 20,
    },
    quoteContainer: {
        width: '100%',
        alignItems: 'center',
    },
    text: {
        fontSize: 18,
        fontStyle: 'italic',
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
});
