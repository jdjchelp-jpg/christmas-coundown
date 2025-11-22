import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withDelay,
    Easing,
    cancelAnimation,
} from 'react-native-reanimated';

const GIFTS = [
    { color: '#FF5252', icon: '🎁' }, // Red
    { color: '#4CAF50', icon: '🎁' }, // Green
    { color: '#2196F3', icon: '🎁' }, // Blue
    { color: '#FFEB3B', icon: '🎁' }, // Yellow
    { color: '#9C27B0', icon: '🎁' }, // Purple
];

const Gift = ({ index, color, icon }) => {
    const translateY = useSharedValue(0);

    useEffect(() => {
        const delay = index * 200; // Staggered delay

        translateY.value = withDelay(
            delay,
            withRepeat(
                withTiming(-20, {
                    duration: 500,
                    easing: Easing.bezier(0.25, 0.1, 0.25, 1), // Ease out quad-ish
                }),
                -1,
                true // Reverse to bounce back down
            )
        );

        return () => cancelAnimation(translateY);
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: translateY.value }],
        };
    });

    return (
        <Animated.View style={[styles.giftContainer, animatedStyle]}>
            <Text style={[styles.giftIcon, { color: color }]}>{icon}</Text>
        </Animated.View>
    );
};

export const GiftBoxes = () => {
    return (
        <View style={styles.container}>
            {GIFTS.map((gift, index) => (
                <Gift key={index} index={index} color={gift.color} icon={gift.icon} />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        width: '100%',
        paddingHorizontal: 20,
        height: 60,
        marginBottom: 20,
    },
    giftContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    giftIcon: {
        fontSize: 32,
    },
});
