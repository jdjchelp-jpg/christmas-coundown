import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useCountdown } from '../hooks/useCountdown';
import { useTheme } from '../context/ThemeContext';
import { useTranslation } from '../hooks/useTranslation';

const TimeUnit = ({ value, label, theme }) => (
    <View style={styles.unitContainer}>
        <BlurView intensity={20} tint="light" style={[styles.card, { borderColor: theme.colors.card }]}>
            <Text style={[styles.value, { color: theme.colors.text }]}>
                {String(value).padStart(2, '0')}
            </Text>
            <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
        </BlurView>
    </View>
);

export const CountdownTimer = () => {
    const { days, hours, minutes, seconds, isChristmas, isChristmasEve } = useCountdown();
    const { theme } = useTheme();
    const { t } = useTranslation();

    if (isChristmas) {
        return (
            <View style={styles.container}>
                <Text style={[styles.celebrationText, { color: theme.colors.text }]}>
                    {t('common.christmas')}
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <TimeUnit value={days} label={t('countdown.days')} theme={theme} />
                <TimeUnit value={hours} label={t('countdown.hours')} theme={theme} />
            </View>
            <View style={styles.row}>
                <TimeUnit value={minutes} label={t('countdown.minutes')} theme={theme} />
                <TimeUnit value={seconds} label={t('countdown.seconds')} theme={theme} />
            </View>
            {isChristmasEve && (
                <Text style={[styles.eveText, { color: theme.colors.accent }]}>
                    {t('common.eve')}
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 15,
    },
    unitContainer: {
        marginHorizontal: 8,
    },
    card: {
        width: 100,
        height: 100,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    value: {
        fontSize: 40,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        opacity: 0.8,
    },
    celebrationText: {
        fontSize: 48,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    eveText: {
        marginTop: 20,
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});
