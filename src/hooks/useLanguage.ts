import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

export const useLanguage = () => {
  const { i18n, t } = useTranslation('common');
  
  const currentLanguage = i18n.language;
  const isRTL = currentLanguage === 'ar';
  
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
  
  const toggleLanguage = () => {
    const newLang = currentLanguage === 'en' ? 'ar' : 'en';
    changeLanguage(newLang);
  };
  
  useEffect(() => {
    // Update document direction and language
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
    
    // Update body classes for font styling
    document.body.className = document.body.className
      .replace(/font-(arabic|english)/g, '')
      .trim();
    
    document.body.classList.add(isRTL ? 'font-arabic' : 'font-english');
  }, [currentLanguage, isRTL]);
  
  return {
    currentLanguage,
    isRTL,
    changeLanguage,
    toggleLanguage,
    t,
  };
};