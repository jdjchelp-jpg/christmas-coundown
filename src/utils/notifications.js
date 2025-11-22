import * as Notifications from 'expo-notifications';
import { differenceInSeconds } from 'date-fns';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export const registerForPushNotificationsAsync = async () => {
    let token;
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }
    if (finalStatus !== 'granted') {
        // alert('Failed to get push token for push notification!');
        return;
    }
    return finalStatus;
};

export const scheduleChristmasNotifications = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();

    const now = new Date();
    const currentYear = now.getFullYear();
    const christmas = new Date(currentYear, 11, 25, 0, 0, 0);

    // If Christmas passed, schedule for next year
    let targetChristmas = christmas;
    if (now > new Date(currentYear, 11, 25, 23, 59, 59)) {
        targetChristmas = new Date(currentYear + 1, 11, 25, 0, 0, 0);
    }

    const schedule = [
        { title: "🎄 Only 1 week until Christmas!", body: "Get your gifts ready!", daysBefore: 7 },
        { title: "🎅 Just 3 days left!", body: "Santa is preparing his sleigh!", daysBefore: 3 },
        { title: "🎁 Christmas tomorrow!", body: "One more sleep!", daysBefore: 1 },
        { title: "🎄 Merry Christmas!", body: "It's finally here! Open the app for a surprise!", daysBefore: 0 },
    ];

    for (const item of schedule) {
        const triggerDate = new Date(targetChristmas);
        triggerDate.setDate(triggerDate.getDate() - item.daysBefore);
        triggerDate.setHours(9, 0, 0, 0); // 9 AM

        if (triggerDate > now) {
            const seconds = differenceInSeconds(triggerDate, now);
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: item.title,
                    body: item.body,
                },
                trigger: {
                    seconds: seconds,
                },
            });
        }
    }
};
