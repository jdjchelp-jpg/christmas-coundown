import React from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming } from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';
import { differenceInSeconds, startOfYear, endOfYear, getYear } from 'date-fns';
import { useTranslation } from '../hooks/useTranslation';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const { width } = Dimensions.get('window');
const SIZE = width * 0.6;
const STROKE_WIDTH = 15;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const ProgressCircle = () => {
    const { theme } = useTheme();
    const { t } = useTranslation();

    // Calculate progress
    const now = new Date();
    const currentYear = getYear(now);
    const start = startOfYear(now);
    const christmas = new Date(currentYear, 11, 25);

    let targetDate = christmas;
    let startDate = start;

    if (now > new Date(currentYear, 11, 25, 23, 59, 59)) {
        targetDate = new Date(currentYear + 1, 11, 25);
        startDate = new Date(currentYear + 1, 0, 1);
    }

    const totalDuration = differenceInSeconds(targetDate, startDate);
    const elapsed = differenceInSeconds(now, startDate);
    let progress = elapsed / totalDuration;

    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;

    const animatedProps = useAnimatedProps(() => {
        const strokeDashoffset = CIRCUMFERENCE * (1 - progress);
        return {
            strokeDashoffset: withTiming(strokeDashoffset, { duration: 1000 }),
        };
    });

    return (
        <View style={styles.container}>
            <Svg width={SIZE} height={SIZE}>
                <Circle
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={RADIUS}
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth={STROKE_WIDTH}
                />
                <AnimatedCircle
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={RADIUS}
                    stroke={theme.colors.progress[0]}
                    strokeWidth={STROKE_WIDTH}
                    strokeDasharray={CIRCUMFERENCE}
                    animatedProps={animatedProps}
                    strokeLinecap="round"
                    rotation="-90"
                    origin={`${SIZE / 2}, ${SIZE / 2}`}
                />
            </Svg>
            <View style={styles.textContainer}>
                <Text style={[styles.percentage, { color: theme.colors.text }]}>
                    {Math.round(progress * 100)}%
                </Text>
                <Text style={[styles.label, { color: theme.colors.text }]}>{t('common.complete')}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
    },
    textContainer: {
        position: 'absolute',
        alignItems: 'center',
    },
    percentage: {
        fontSize: 40,
        fontWeight: 'bold',
    },
    label: {
        fontSize: 14,
        opacity: 0.8,
        textTransform: 'uppercase',
    },
});
