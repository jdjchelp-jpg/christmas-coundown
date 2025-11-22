import React, { useEffect } from 'react';
import { StyleSheet, Dimensions, Text } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withRepeat,
    withDelay,
    Easing,
    cancelAnimation,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export const SantaSleigh = () => {
    const translateX = useSharedValue(-200); // Start off-screen left

    useEffect(() => {
        const duration = 10000; // 10 seconds flight
        const interval = 60000; // Every 60 seconds

        const animateSanta = () => {
            translateX.value = -200; // Reset
            translateX.value = withTiming(width + 200, {
                duration: duration,
                easing: Easing.linear,
            });
        };

        // Initial flight after a short delay
        const initialDelay = setTimeout(animateSanta, 5000);

        // Schedule periodic flights
        const timer = setInterval(animateSanta, interval);

        return () => {
            clearTimeout(initialDelay);
            clearInterval(timer);
            cancelAnimation(translateX);
        };
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: translateX.value }],
        };
    });

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <Text style={styles.santa}>🎅🛷🦌🦌</Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: '15%',
        left: 0,
        zIndex: 10,
    },
    santa: {
        fontSize: 40,
    },
});
