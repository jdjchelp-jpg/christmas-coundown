import React from 'react';
import { registerWidgetTaskHandler } from 'react-native-android-widget';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DayWidget } from './DayWidget';
import { DayHourWidget } from './DayHourWidget';
import { DayHourMinWidget } from './DayHourMinWidget';
import { FullCountdownWidget } from './FullCountdownWidget';
import { THEMES } from '../constants/themes';

const getTheme = async () => {
    try {
        const themeId = await AsyncStorage.getItem('theme');
        return THEMES[themeId] || THEMES['classic'];
    } catch (e) {
        return THEMES['classic'];
    }
};

const calculateTimeLeft = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    let christmas = new Date(currentYear, 11, 25, 0, 0, 0);

    if (now > new Date(currentYear, 11, 25, 23, 59, 59)) {
        christmas = new Date(currentYear + 1, 11, 25, 0, 0, 0);
    }

    const diff = christmas - now;

    if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { days, hours, minutes, seconds };
};

export async function widgetTaskHandler(props) {
    const widgetInfo = props.widgetInfo;
    const theme = await getTheme();
    const { days, hours, minutes, seconds } = calculateTimeLeft();

    const themeColor = theme.colors.background[0]; // Use primary background color
    const textColor = theme.colors.text;

    switch (props.widgetName) {
        case 'DayWidget':
            props.renderWidget(
                <DayWidget days={days} themeColor={themeColor} textColor={textColor} />
            );
            break;
        case 'DayHourWidget':
            props.renderWidget(
                <DayHourWidget days={days} hours={hours} themeColor={themeColor} textColor={textColor} />
            );
            break;
        case 'DayHourMinWidget':
            props.renderWidget(
                <DayHourMinWidget days={days} hours={hours} minutes={minutes} themeColor={themeColor} textColor={textColor} />
            );
            break;
        case 'FullCountdownWidget':
            props.renderWidget(
                <FullCountdownWidget days={days} hours={hours} minutes={minutes} seconds={seconds} themeColor={themeColor} textColor={textColor} />
            );
            break;
        default:
            break;
    }
}
