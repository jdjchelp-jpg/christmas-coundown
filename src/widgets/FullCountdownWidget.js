import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

export function FullCountdownWidget({ days, hours, minutes, seconds, themeColor, textColor }) {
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
            <FlexWidget style={{ alignItems: 'center', marginHorizontal: 4 }}>
                <TextWidget
                    text={String(days)}
                    style={{
                        fontSize: 20,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="DAYS"
                    style={{
                        fontSize: 8,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>

            <FlexWidget style={{ alignItems: 'center', marginHorizontal: 4 }}>
                <TextWidget
                    text={String(hours)}
                    style={{
                        fontSize: 20,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="HRS"
                    style={{
                        fontSize: 8,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>

            <FlexWidget style={{ alignItems: 'center', marginHorizontal: 4 }}>
                <TextWidget
                    text={String(minutes)}
                    style={{
                        fontSize: 20,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="MIN"
                    style={{
                        fontSize: 8,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>

            <FlexWidget style={{ alignItems: 'center', marginHorizontal: 4 }}>
                <TextWidget
                    text={String(seconds)}
                    style={{
                        fontSize: 20,
                        fontWeight: 'bold',
                        color: textColor,
                    }}
                />
                <TextWidget
                    text="SEC"
                    style={{
                        fontSize: 8,
                        fontWeight: 'bold',
                        color: textColor,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>
        </FlexWidget>
    );
}
