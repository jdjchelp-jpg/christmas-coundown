import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence } from 'react-native-reanimated';
import { useCountdown } from '../hooks/useCountdown';

const Ornament = ({ color, x, y, delay }) => {
    const scale = useSharedValue(0);

    useEffect(() => {
        scale.value = withTiming(1, { duration: 1000, delay });
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <Animated.View
            style={[
                styles.ornament,
                { backgroundColor: color, left: x, top: y },
                animatedStyle,
            ]}
        />
    );
};

export const ChristmasTree = () => {
    const { isChristmas, isChristmasEve } = useCountdown();

    // Calculate decoration progress based on time on Dec 24
    // Dec 24 00:00 -> 0%
    // Dec 25 00:00 -> 100%
    const now = new Date();
    let decorationProgress = 0;

    if (isChristmas) {
        decorationProgress = 1;
    } else if (isChristmasEve) {
        const startOfEve = new Date(now.getFullYear(), 11, 24, 0, 0, 0);
        const totalSeconds = 24 * 3600;
        const elapsed = (now - startOfEve) / 1000;
        decorationProgress = elapsed / totalSeconds;
    }

    // If not Eve or Christmas, return null (Tree appears Dec 24 00:00)
    if (!isChristmas && !isChristmasEve) return null;

    const ornaments = [
        { color: 'red', x: '20%', y: '60%', threshold: 0.1 },
        { color: 'gold', x: '50%', y: '50%', threshold: 0.2 },
        { color: 'blue', x: '70%', y: '70%', threshold: 0.3 },
        { color: 'red', x: '40%', y: '40%', threshold: 0.4 },
        { color: 'silver', x: '60%', y: '30%', threshold: 0.5 },
        { color: 'gold', x: '30%', y: '70%', threshold: 0.6 },
        { color: 'blue', x: '50%', y: '20%', threshold: 0.7 },
        { color: 'red', x: '80%', y: '60%', threshold: 0.8 },
        { color: 'silver', x: '10%', y: '80%', threshold: 0.9 },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.tree}>🎄</Text>
            {ornaments.map((o, i) => (
                decorationProgress >= o.threshold && (
                    <Ornament key={i} color={o.color} x={o.x} y={o.y} delay={i * 100} />
                )
            ))}
            {decorationProgress >= 1 && (
                <Text style={styles.star}>🌟</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        width: 200,
        height: 240,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tree: {
        fontSize: 200,
        lineHeight: 240, // Adjust to center vertically
    },
    ornament: {
        position: 'absolute',
        width: 15,
        height: 15,
        borderRadius: 7.5,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.2)',
    },
    star: {
        position: 'absolute',
        top: 10,
        fontSize: 40,
    },
});
