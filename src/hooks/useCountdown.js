import { useState, useEffect } from 'react';
import { differenceInSeconds, getYear, isAfter, startOfDay, addYears } from 'date-fns';

export const useCountdown = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalSeconds: 0,
        isChristmas: false,
        isChristmasEve: false,
        year: new Date().getFullYear(),
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const currentYear = getYear(now);

            // Christmas is Dec 25
            let christmasDate = new Date(currentYear, 11, 25, 0, 0, 0); // Month is 0-indexed (11 is Dec)

            // If Christmas has passed this year (it's Dec 26 or later), target next year
            // The user requirement says: Dec 26 12:00 AM: Tree disappears, auto-switch next year
            // So if now is after Dec 25 23:59:59, we switch to next year.
            // Actually, let's stick to the user flow: "Dec 26 midnight: Reset next year"
            const endOfChristmas = new Date(currentYear, 11, 25, 23, 59, 59);

            if (isAfter(now, endOfChristmas)) {
                christmasDate = addYears(christmasDate, 1);
            }

            const totalSeconds = differenceInSeconds(christmasDate, now);

            if (totalSeconds <= 0) {
                // It's Christmas! (or we are in the negative zone before the reset logic kicks in fully, but handled above)
                // Wait, if now is Dec 25 10:00 AM, totalSeconds will be negative relative to Dec 25 00:00:00.
                // We need to handle the "It's Christmas" state explicitly.

                const isXmas = now.getMonth() === 11 && now.getDate() === 25;
                const isEve = now.getMonth() === 11 && now.getDate() === 24;

                setTimeLeft({
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0,
                    totalSeconds: 0,
                    isChristmas: isXmas,
                    isChristmasEve: isEve,
                    year: getYear(christmasDate),
                });
                return;
            }

            const days = Math.floor(totalSeconds / (3600 * 24));
            const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = Math.floor(totalSeconds % 60);

            const isEve = now.getMonth() === 11 && now.getDate() === 24;

            setTimeLeft({
                days,
                hours,
                minutes,
                seconds,
                totalSeconds,
                isChristmas: false,
                isChristmasEve: isEve,
                year: getYear(christmasDate),
            });
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, []);

    return timeLeft;
};
