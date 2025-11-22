import { useState, useEffect } from 'react';
import { QUOTES } from '../constants/quotes';

export const useQuotes = (interval = 8000) => {
    const [currentQuote, setCurrentQuote] = useState(QUOTES[0]);

    useEffect(() => {
        const rotateQuote = () => {
            const randomIndex = Math.floor(Math.random() * QUOTES.length);
            setCurrentQuote(QUOTES[randomIndex]);
        };

        const timer = setInterval(rotateQuote, interval);

        return () => clearInterval(timer);
    }, [interval]);

    return currentQuote;
};
