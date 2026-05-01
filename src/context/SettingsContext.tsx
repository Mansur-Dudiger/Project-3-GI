'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Locale } from '@/types';

export type Currency = 'USD' | 'RUB' | 'AED' | 'TRY';

interface SettingsContextType {
  locale: Locale;
  currency: Currency;
  setLocale: (locale: Locale) => void;
  setCurrency: (currency: Currency) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [currency, setCurrencyState] = useState<Currency>('USD');

  // Load from localStorage on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem('user_locale') as Locale;
    const savedCurrency = localStorage.getItem('user_currency') as Currency;
    
    if (savedLocale) {
      setLocaleState(savedLocale);
      if (savedLocale === 'ar') document.documentElement.dir = 'rtl';
    }
    if (savedCurrency) setCurrencyState(savedCurrency);
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('user_locale', newLocale);
    
    // Auto RTL and currency handling based on specs
    if (newLocale === 'ar') {
      document.documentElement.dir = 'rtl';
      setCurrency('AED'); // Auto switch to Dirhams for Arabic
    } else {
      document.documentElement.dir = 'ltr';
    }
  };

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    localStorage.setItem('user_currency', newCurrency);
  };

  return (
    <SettingsContext.Provider value={{ locale, currency, setLocale, setCurrency }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
