import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

export function DayHourWidget({ days, hours, themeColor, textColor }) {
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
            <FlexWidget style={{ alignItems: 'center', marginRight: 16 }}>
                <TextWidget
                    text={String(days)}
                    style={{
                        fontSize: 32,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="DAYS"
                    style={{
                        fontSize: 12,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>

            <FlexWidget style={{ alignItems: 'center' }}>
                <TextWidget
                    text={String(hours)}
                    style={{
                        fontSize: 32,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="HRS"
                    style={{
                        fontSize: 12,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>
        </FlexWidget>
    );
}
