import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

export function DayHourMinWidget({ days, hours, minutes, themeColor, textColor }) {
    return (
        <FlexWidget
            style={{
                height: 'match_parent',
                width: 'match_parent',
                backgroundColor: themeColor,
                borderRadius: 16,
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
            }}
        >
            <FlexWidget style={{ alignItems: 'center', marginHorizontal: 8 }}>
                <TextWidget
                    text={String(days)}
                    style={{
                        fontSize: 24,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="DAYS"
                    style={{
                        fontSize: 10,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>

            <FlexWidget style={{ alignItems: 'center', marginHorizontal: 8 }}>
                <TextWidget
                    text={String(hours)}
                    style={{
                        fontSize: 24,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="HRS"
                    style={{
                        fontSize: 10,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>

            <FlexWidget style={{ alignItems: 'center', marginHorizontal: 8 }}>
                <TextWidget
                    text={String(minutes)}
                    style={{
                        fontSize: 24,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="MINS"
                    style={{
                        fontSize: 10,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>
        </FlexWidget>
    );
}
