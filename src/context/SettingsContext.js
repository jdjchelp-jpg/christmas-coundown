import React, { createContext, useState, useEffect, useContext } from 'react';
import { storeData, getData } from '../utils/storage';

const SettingsContext = createContext();

const DEFAULT_SETTINGS = {
    snowIntensity: 50,
    musicVolume: 50,
    isMusicPlaying: false,
    customMusicUrl: 'https://audio.jukehost.co.uk/WQF2nafozymUdCIyomH2I1R1v41NO4hk',
    notificationsEnabled: true,
    language: 'en',
};

export const SettingsProvider = ({ children }) => {
    const [settings, setSettingsState] = useState(DEFAULT_SETTINGS);

    useEffect(() => {
        const loadSettings = async () => {
            const savedSettings = await getData('app_settings');
            if (savedSettings) {
                setSettingsState({ ...DEFAULT_SETTINGS, ...savedSettings });
            }
        };
        loadSettings();
    }, []);

    const updateSetting = (key, value) => {
        setSettingsState((prev) => {
            const newSettings = { ...prev, [key]: value };
            storeData('app_settings', newSettings);
            return newSettings;
        });
    };

    return (
        <SettingsContext.Provider value={{ settings, updateSetting }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => useContext(SettingsContext);
