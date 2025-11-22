import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withRepeat,
    withDelay,
    Easing,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const NUM_CONFETTI = 50;
const COLORS = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF'];

const ConfettiPiece = ({ index }) => {
    const x = useSharedValue(Math.random() * width);
    const y = useSharedValue(-20);
    const rotation = useSharedValue(0);

    useEffect(() => {
        const duration = Math.random() * 3000 + 2000;
        const delay = Math.random() * 2000;

        y.value = withDelay(
            delay,
            withRepeat(
                withTiming(height + 20, { duration, easing: Easing.linear }),
                -1,
                false
            )
        );

        rotation.value = withDelay(
            delay,
            withRepeat(
                withTiming(360, { duration: duration, easing: Easing.linear }),
                -1,
                false
            )
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: x.value },
            { translateY: y.value },
            { rotate: `${rotation.value}deg` },
        ],
    }));

    return (
        <Animated.View
            style={[
                styles.confetti,
                { backgroundColor: COLORS[index % COLORS.length] },
                animatedStyle,
            ]}
        />
    );
};

export const Confetti = () => {
    const pieces = Array.from({ length: NUM_CONFETTI }).map((_, i) => i);

    return (
        <View style={styles.container} pointerEvents="none">
            {pieces.map((i) => (
                <ConfettiPiece key={i} index={i} />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 20,
    },
    confetti: {
        position: 'absolute',
        width: 10,
        height: 10,
    },
});
