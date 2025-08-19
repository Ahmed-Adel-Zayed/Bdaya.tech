import React from 'react';
import { Mail, Phone, MapPin, Globe, Heart, ArrowUp } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const Footer: React.FC = () => {
  const { t, isRTL } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    services: [
      { key: 'web_development', href: '#services' },
      { key: 'mobile_apps', href: '#services' },
      { key: 'cloud_solutions', href: '#services' },
      { key: 'ai_solutions', href: '#services' }
    ],
    company: [
      { key: 'about', href: '#about' },
      { key: 'portfolio', href: '#portfolio' },
      { key: 'testimonials', href: '#testimonials' },
      { key: 'contact', href: '#contact' }
    ],
    support: [
      { key: 'documentation', href: '#' },
      { key: 'help_center', href: '#' },
      { key: 'privacy_policy', href: '#' },
      { key: 'terms_of_service', href: '#' }
    ]
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: '#',
      icon: Globe,
      color: 'hover:bg-blue-600'
    },
    {
      name: 'GitHub',
      href: '#',
      icon: Globe,
      color: 'hover:bg-gray-800'
    },
    {
      name: 'Twitter',
      href: '#',
      icon: Globe,
      color: 'hover:bg-blue-500'
    },
    {
      name: 'Instagram',
      href: '#',
      icon: Globe,
      color: 'hover:bg-pink-600'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white relative">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className={`
                text-2xl font-bold text-white mb-4
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                Bdaya.tech
              </h3>
              <p className={`
                text-gray-300 leading-relaxed
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('footer.company_description')}
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <a 
                  href="mailto:info@bdaya.tech" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  info@bdaya.tech
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <a 
                  href="tel:+966501234567" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  +966 50 123 4567
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 mt-1" />
                <span className={`
                  text-gray-300
                  ${isRTL ? 'font-arabic' : 'font-english'}
                `}>
                  {t('footer.address')}
                </span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className={`
              text-lg font-bold text-white mb-6
              ${isRTL ? 'font-arabic' : 'font-english'}
            `}>
              {t('footer.services')}
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className={`
                      text-gray-300 hover:text-white transition-colors duration-200
                      ${isRTL ? 'font-arabic' : 'font-english'}
                    `}
                  >
                    {t(`footer.links.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className={`
              text-lg font-bold text-white mb-6
              ${isRTL ? 'font-arabic' : 'font-english'}
            `}>
              {t('footer.company')}
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className={`
                      text-gray-300 hover:text-white transition-colors duration-200
                      ${isRTL ? 'font-arabic' : 'font-english'}
                    `}
                  >
                    {t(`footer.links.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Newsletter */}
          <div>
            <h4 className={`
              text-lg font-bold text-white mb-6
              ${isRTL ? 'font-arabic' : 'font-english'}
            `}>
              {t('footer.support')}
            </h4>
            <ul className="space-y-3 mb-6">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className={`
                      text-gray-300 hover:text-white transition-colors duration-200
                      ${isRTL ? 'font-arabic' : 'font-english'}
                    `}
                  >
                    {t(`footer.links.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>

            {/* Newsletter Signup */}
            <div>
              <h5 className={`
                font-bold text-white mb-3
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('footer.newsletter.title')}
              </h5>
              <p className={`
                text-gray-300 text-sm mb-4
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('footer.newsletter.description')}
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder={t('footer.newsletter.placeholder')}
                  className={`
                    flex-1 px-3 py-2 bg-gray-800 border border-gray-700 
                    rounded-lg text-white placeholder-gray-400 
                    focus:ring-2 focus:ring-primary-500 focus:border-transparent
                    ${isRTL ? 'text-right font-arabic' : 'font-english'}
                  `}
                />
                <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors duration-200">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className={`
                font-bold text-white mb-4 md:mb-0
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('footer.follow_us')}
              </h4>
            </div>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                      w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center 
                      text-gray-300 hover:text-white transition-all duration-200 
                      ${social.color}
                    `}
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className={`
                text-gray-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('footer.copyright', { year: new Date().getFullYear() })}
              </span>
              <Heart className="w-4 h-4 text-red-500" />
              <span className={`
                text-gray-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('footer.made_with_love')}
              </span>
            </div>
            
            <div className="flex items-center gap-6">
              <a
                href="#"
                className={`
                  text-gray-300 hover:text-white transition-colors duration-200 text-sm
                  ${isRTL ? 'font-arabic' : 'font-english'}
                `}
              >
                {t('footer.privacy_policy')}
              </a>
              <a
                href="#"
                className={`
                  text-gray-300 hover:text-white transition-colors duration-200 text-sm
                  ${isRTL ? 'font-arabic' : 'font-english'}
                `}
              >
                {t('footer.terms_of_service')}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`
          fixed bottom-8 w-12 h-12 bg-primary-600 hover:bg-primary-700 
          text-white rounded-full shadow-lg hover:shadow-xl 
          transition-all duration-200 flex items-center justify-center 
          z-50 hover:scale-110
          ${isRTL ? 'left-8' : 'right-8'}
        `}
        aria-label="Back to top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </footer>
  );
};

export default Footer;