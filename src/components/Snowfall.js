import React, { useEffect } from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withDelay,
    Easing,
    cancelAnimation,
} from 'react-native-reanimated';
import { useSettings } from '../context/SettingsContext';

const { width, height } = Dimensions.get('window');
const NUM_SNOWFLAKES = 50;

const Snowflake = ({ index, intensity }) => {
    const x = useSharedValue(Math.random() * width);
    const y = useSharedValue(-20);
    const scale = useSharedValue(Math.random() * 0.5 + 0.5);
    const opacity = useSharedValue(Math.random() * 0.5 + 0.5);

    useEffect(() => {
        const duration = Math.random() * 5000 + 3000; // 3-8 seconds
        const delay = Math.random() * 5000;

        y.value = withDelay(
            delay,
            withRepeat(
                withTiming(height + 20, {
                    duration: duration,
                    easing: Easing.linear,
                }),
                -1, // Infinite
                false
            )
        );

        // Optional: Add horizontal sway
        x.value = withDelay(
            delay,
            withRepeat(
                withTiming(x.value + (Math.random() * 50 - 25), {
                    duration: duration / 2,
                    easing: Easing.sin,
                }),
                -1,
                true
            )
        )

        return () => {
            cancelAnimation(y);
            cancelAnimation(x);
        }
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateX: x.value },
                { translateY: y.value },
                { scale: scale.value },
            ],
            opacity: opacity.value * (intensity / 100),
        };
    });

    if (intensity === 0) return null;

    return <Animated.View style={[styles.snowflake, animatedStyle]} />;
};

export const Snowfall = () => {
    const { settings } = useSettings();
    const snowflakes = Array.from({ length: NUM_SNOWFLAKES }).map((_, i) => i);

    if (settings.snowIntensity === 0) return null;

    return (
        <View style={styles.container} pointerEvents="none">
            {snowflakes.map((i) => (
                <Snowflake key={i} index={i} intensity={settings.snowIntensity} />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 1,
    },
    snowflake: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'white',
        position: 'absolute',
    },
});
