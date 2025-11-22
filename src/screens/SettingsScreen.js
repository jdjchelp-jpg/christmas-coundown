import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Switch, TextInput } from 'react-native';
import Slider from '@react-native-community/slider';
import { useTheme } from '../context/ThemeContext';
import { useSettings } from '../context/SettingsContext';
import { GradientBackground } from '../components/GradientBackground';
import { useTranslation } from '../hooks/useTranslation';

const ThemeOption = ({ themeItem, isSelected, onSelect }) => (
    <TouchableOpacity
        style={[
            styles.themeOption,
            { backgroundColor: themeItem.colors.background[0], borderColor: isSelected ? '#FFF' : 'transparent' },
        ]}
        onPress={() => onSelect(themeItem.id)}
        accessibilityLabel={`Select ${themeItem.name} theme`}
        accessibilityRole="button"
        accessibilityState={{ selected: isSelected }}
    >
        {isSelected && <View style={styles.selectedIndicator} />}
        <Text style={styles.themeName}>{themeItem.name}</Text>
    </TouchableOpacity>
);

export const SettingsScreen = () => {
    const { theme, setTheme, themes } = useTheme();
    const { settings, updateSetting } = useSettings();
    const { t } = useTranslation();

    return (
        <GradientBackground>
            <ScrollView style={styles.container} contentContainerStyle={styles.content}>
                <Text style={[styles.header, { color: theme.colors.text }]}>{t('settings.title')}</Text>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t('settings.themes')}</Text>
                    <View style={styles.themesGrid}>
                        {Object.values(themes).map((t) => (
                            <ThemeOption
                                key={t.id}
                                themeItem={t}
                                isSelected={theme.id === t.id}
                                onSelect={setTheme}
                            />
                        ))}
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                        {t('settings.snow')}: {Math.round(settings.snowIntensity)}%
                    </Text>
                    <Slider
                        style={{ width: '100%', height: 40 }}
                        minimumValue={0}
                        maximumValue={100}
                        value={settings.snowIntensity}
                        onValueChange={(val) => updateSetting('snowIntensity', val)}
                        minimumTrackTintColor={theme.colors.accent}
                        maximumTrackTintColor="#FFFFFF"
                    />
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t('settings.music')}</Text>
                    <View style={styles.row}>
                        <Text style={{ color: theme.colors.text }}>{t('settings.volume')}</Text>
                        <Slider
                            style={{ flex: 1, marginLeft: 10 }}
                            minimumValue={0}
                            maximumValue={100}
                            value={settings.musicVolume}
                            onValueChange={(val) => updateSetting('musicVolume', val)}
                            minimumTrackTintColor={theme.colors.accent}
                            maximumTrackTintColor="#FFFFFF"
                        />
                    </View>
                    <View style={styles.row}>
                        <Text style={{ color: theme.colors.text }}>{t('settings.playMusic')}</Text>
                        <Switch
                            value={settings.isMusicPlaying}
                            onValueChange={(val) => updateSetting('isMusicPlaying', val)}
                            trackColor={{ false: '#767577', true: theme.colors.accent }}
                        />
                    </View>
                    <Text style={[styles.subLabel, { color: theme.colors.text }]}>{t('settings.customUrl')}</Text>
                    <TextInput
                        style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.card }]}
                        value={settings.customMusicUrl}
                        onChangeText={(val) => updateSetting('customMusicUrl', val)}
                        placeholder="https://..."
                        placeholderTextColor="rgba(255,255,255,0.5)"
                    />
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t('settings.notifications')}</Text>
                    <View style={styles.row}>
                        <Text style={{ color: theme.colors.text }}>{t('settings.enableNotifications')}</Text>
                        <Switch
                            value={settings.notificationsEnabled}
                            onValueChange={(val) => updateSetting('notificationsEnabled', val)}
                            trackColor={{ false: '#767577', true: theme.colors.accent }}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{t('settings.language')}</Text>
                    <View style={styles.row}>
                        {['en', 'es', 'fr', 'nl'].map(lang => (
                            <TouchableOpacity
                                key={lang}
                                onPress={() => updateSetting('language', lang)}
                                style={[
                                    styles.langButton,
                                    settings.language === lang && { backgroundColor: theme.colors.accent }
                                ]}
                                accessibilityLabel={`Select language ${lang}`}
                                accessibilityRole="button"
                                accessibilityState={{ selected: settings.language === lang }}
                            >
                                <Text style={{ color: settings.language === lang ? '#000' : theme.colors.text }}>
                                    {lang.toUpperCase()}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

            </ScrollView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 20,
        paddingTop: 50,
    },
    header: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    section: {
        marginBottom: 30,
        backgroundColor: 'rgba(0,0,0,0.2)',
        padding: 15,
        borderRadius: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    themesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    themeOption: {
        width: '48%',
        height: 60,
        marginBottom: 10,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    themeName: {
        color: '#FFF',
        fontWeight: 'bold',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowRadius: 2,
    },
    selectedIndicator: {
        position: 'absolute',
        top: 5,
        right: 5,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#FFF',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    subLabel: {
        fontSize: 14,
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    langButton: {
        padding: 10,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        marginRight: 10
    }
});
