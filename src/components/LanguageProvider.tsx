import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState('fa');
  const { i18n: i18nInstance } = useTranslation();

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    i18nInstance.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'fa';
    setLanguageState(savedLanguage);
    i18nInstance.changeLanguage(savedLanguage);
    
    // Set document direction for RTL support
    document.documentElement.setAttribute('dir', savedLanguage === 'fa' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', savedLanguage);
  }, [i18nInstance]);

  useEffect(() => {
    // Update document direction when language changes
    document.documentElement.setAttribute('dir', language === 'fa' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;
