import { useSettings } from '../context/SettingsContext';
import { TRANSLATIONS } from '../constants/translations';

export const useTranslation = () => {
    const { settings } = useSettings();
    const language = settings.language || 'en';

    const t = (key) => {
        return TRANSLATIONS[language][key] || key;
    };

    return { t, language };
};
