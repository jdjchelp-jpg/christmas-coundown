import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withDelay,
    Easing,
    cancelAnimation,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';

const NUM_SPARKLES = 30;

const Sparkle = ({ index, color }) => {
    const scale = useSharedValue(0);
    const opacity = useSharedValue(0);
    const x = Math.random() * 100; // Percentage
    const y = Math.random() * 100; // Percentage

    useEffect(() => {
        const duration = Math.random() * 2000 + 1000;
        const delay = Math.random() * 2000;

        scale.value = withDelay(
            delay,
            withRepeat(
                withTiming(1, { duration: duration / 2, easing: Easing.ease }),
                -1,
                true
            )
        );

        opacity.value = withDelay(
            delay,
            withRepeat(
                withTiming(1, { duration: duration / 2, easing: Easing.ease }),
                -1,
                true
            )
        );

        return () => {
            cancelAnimation(scale);
            cancelAnimation(opacity);
        }
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
            opacity: opacity.value,
        };
    });

    return (
        <Animated.View
            style={[
                styles.sparkle,
                {
                    left: `${x}%`,
                    top: `${y}%`,
                    backgroundColor: color,
                },
                animatedStyle,
            ]}
        />
    );
};

export const Sparkles = () => {
    const { theme } = useTheme();
    const sparkles = Array.from({ length: NUM_SPARKLES }).map((_, i) => i);

    return (
        <View style={styles.container} pointerEvents="none">
            {sparkles.map((i) => (
                <Sparkle key={i} index={i} color={theme.colors.accent} />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 0,
    },
    sparkle: {
        position: 'absolute',
        width: 4,
        height: 4,
        borderRadius: 2,
    },
});
