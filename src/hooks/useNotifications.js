import { useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';
import { registerForPushNotificationsAsync, scheduleChristmasNotifications } from '../utils/notifications';
import * as Notifications from 'expo-notifications';

export const useNotifications = () => {
    const { settings } = useSettings();

    useEffect(() => {
        const setupNotifications = async () => {
            if (settings.notificationsEnabled) {
                const status = await registerForPushNotificationsAsync();
                if (status === 'granted') {
                    await scheduleChristmasNotifications();
                }
            } else {
                await Notifications.cancelAllScheduledNotificationsAsync();
            }
        };

        setupNotifications();
    }, [settings.notificationsEnabled]);
};
