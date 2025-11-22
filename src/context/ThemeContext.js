import React, { createContext, useState, useEffect, useContext } from 'react';
import { THEMES, DEFAULT_THEME } from '../constants/themes';
import { storeData, getData } from '../utils/storage';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(DEFAULT_THEME);

    useEffect(() => {
        const loadTheme = async () => {
            const savedThemeId = await getData('theme_id');
            if (savedThemeId && THEMES[savedThemeId]) {
                setThemeState(THEMES[savedThemeId]);
            }
        };
        loadTheme();
    }, []);

    const setTheme = (themeId) => {
        if (THEMES[themeId]) {
            setThemeState(THEMES[themeId]);
            storeData('theme_id', themeId);
        }
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
