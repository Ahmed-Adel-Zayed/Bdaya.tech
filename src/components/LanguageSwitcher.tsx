import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface LanguageSwitcherProps {
  className?: string;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { currentLanguage, toggleLanguage, t } = useLanguage();
  
  return (
    <button
      onClick={toggleLanguage}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-xl
        bg-gradient-to-r from-purple-500/20 to-cyan-500/20 hover:from-purple-500/30 hover:to-cyan-500/30
        backdrop-blur-sm border border-purple-400/30 hover:border-cyan-400/50
        text-gray-300 hover:text-white
        transition-all duration-300 ease-in-out
        transform hover:scale-110 hover:rotate-1
        shadow-lg hover:shadow-purple-500/25
        ${className}
      `}
      aria-label={`Switch to ${currentLanguage === 'en' ? 'Arabic' : 'English'}`}
    >
      <Globe className="w-5 h-5 text-cyan-400" />
      <span className="text-sm font-semibold">
        {t('nav.language')}
      </span>
    </button>
  );
};

export default LanguageSwitcher;