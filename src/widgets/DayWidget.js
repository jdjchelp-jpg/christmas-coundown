import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

export function DayWidget({ days, themeColor, textColor }) {
    return (
        <FlexWidget
            style={{
                height: 'match_parent',
                width: 'match_parent',
                backgroundColor: themeColor,
                borderRadius: 16,
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
            }}
        >
            <TextWidget
                text={String(days)}
                style={{
                    fontSize: 48,
                    fontFamily: 'Inter',
                    fontWeight: 'bold',
                    color: textColor,
                }}
            />
            <TextWidget
                text="DAYS"
                style={{
                    fontSize: 14,
                    fontFamily: 'Inter',
                    fontWeight: 'bold',
                    color: textColor,
                    opacity: 0.8,
                }}
            />
        </FlexWidget>
    );
}
