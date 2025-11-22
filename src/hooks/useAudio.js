import { useEffect, useState, useRef } from 'react';
import { Audio } from 'expo-av';
import { useSettings } from '../context/SettingsContext';

export const useAudio = () => {
    const { settings } = useSettings();
    const soundRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const loadSound = async () => {
            try {
                if (soundRef.current) {
                    await soundRef.current.unloadAsync();
                }

                const { sound } = await Audio.Sound.createAsync(
                    { uri: settings.customMusicUrl },
                    { shouldPlay: settings.isMusicPlaying, isLooping: true, volume: settings.musicVolume / 100 }
                );

                soundRef.current = sound;
                setIsLoaded(true);
            } catch (error) {
                console.log('Error loading sound', error);
            }
        };

        loadSound();

        return () => {
            if (soundRef.current) {
                soundRef.current.unloadAsync();
            }
        };
    }, [settings.customMusicUrl]);

    useEffect(() => {
        const updatePlaybackStatus = async () => {
            if (soundRef.current && isLoaded) {
                if (settings.isMusicPlaying) {
                    await soundRef.current.playAsync();
                } else {
                    await soundRef.current.pauseAsync();
                }
            }
        };
        updatePlaybackStatus();
    }, [settings.isMusicPlaying, isLoaded]);

    useEffect(() => {
        const updateVolume = async () => {
            if (soundRef.current && isLoaded) {
                await soundRef.current.setVolumeAsync(settings.musicVolume / 100);
            }
        };
        updateVolume();
    }, [settings.musicVolume, isLoaded]);

    return null;
};
