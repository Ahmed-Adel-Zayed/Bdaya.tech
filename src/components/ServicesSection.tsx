import React, { useEffect, useRef } from 'react';
import { Monitor, Smartphone, Cloud, Brain, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  icon: React.ComponentType<{ className?: string }>;
  titleKey: string;
  descriptionKey: string;
  features: string[];
  color: string;
}

const ServicesSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const services: Service[] = [
    {
      icon: Monitor,
      titleKey: 'web_development',
      descriptionKey: 'web_development_desc',
      features: ['responsive_design', 'modern_frameworks', 'seo_optimization'],
      color: 'primary',
    },
    {
      icon: Smartphone,
      titleKey: 'mobile_apps',
      descriptionKey: 'mobile_apps_desc',
      features: ['cross_platform', 'native_performance', 'user_friendly'],
      color: 'secondary',
    },
    {
      icon: Cloud,
      titleKey: 'cloud_solutions',
      descriptionKey: 'cloud_solutions_desc',
      features: ['scalable_infrastructure', 'secure_hosting', 'backup_solutions'],
      color: 'accent',
    },
    {
      icon: Brain,
      titleKey: 'ai_solutions',
      descriptionKey: 'ai_solutions_desc',
      features: ['machine_learning', 'automation', 'data_analysis'],
      color: 'primary',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards animation
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(cards,
          { opacity: 0, y: 80, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section 
      ref={sectionRef}
      id="services" 
      className="section-padding bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 rounded-full blur-2xl animate-pulse"></div>
      </div>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className={`
              text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent
              tracking-tight drop-shadow-lg
              ${isRTL ? 'font-arabic' : 'font-english'}
            `}
          >
            {t('services.title')}
          </h2>
          <p className={`
            text-xl text-gray-300 max-w-3xl mx-auto font-medium
            ${isRTL ? 'font-arabic' : 'font-english'}
          `}>
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group glass-dark rounded-2xl p-8 hover:bg-slate-800/60 transition-all duration-500 border border-purple-500/20 hover:border-cyan-400/40 hover:-translate-y-3 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 relative overflow-hidden"
              >
                {/* Card Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                {/* Icon */}
                <div className="w-20 h-20 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-cyan-500/20 group-hover:from-purple-500/30 group-hover:to-cyan-500/30 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg group-hover:shadow-purple-500/25">
                  <IconComponent className="w-10 h-10 text-cyan-400 group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className={`
                  text-2xl font-black mb-4 text-white group-hover:text-cyan-400 transition-colors duration-300
                  ${isRTL ? 'font-arabic text-right' : 'font-english text-left'}
                `}>
                  {t(`services.${service.titleKey}`)}
                </h3>

                {/* Description */}
                <p className={`
                  text-gray-300 mb-6 leading-relaxed font-medium
                  ${isRTL ? 'font-arabic text-right' : 'font-english text-left'}
                `}>
                  {t(`services.${service.descriptionKey}`)}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex}
                      className={`
                        flex items-center text-sm text-gray-300 group-hover:text-gray-200 transition-colors duration-300
                        ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}
                      `}
                    >
                      <div className={`
                        w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 shadow-lg
                        ${isRTL ? 'ml-3' : 'mr-3'}
                      `}></div>
                      <span className={`font-medium ${isRTL ? 'font-arabic' : 'font-english'}`}>
                        {t(`services.features.${feature}`)}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Button */}
                <button className={`
                  group/btn flex items-center text-cyan-400 
                  hover:text-white font-semibold transition-all duration-300
                  px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500/10 to-cyan-500/10
                  hover:from-purple-500/20 hover:to-cyan-500/20 border border-cyan-400/30
                  hover:border-cyan-400/60 hover:scale-105
                  ${isRTL ? 'flex-row-reverse' : ''}
                `}>
                  <span className={isRTL ? 'font-arabic' : 'font-english'}>
                    {t('services.learn_more')}
                  </span>
                  <ArrowIcon className={`
                    w-4 h-4 transition-transform duration-300 
                    group-hover/btn:translate-x-1
                    ${isRTL ? 'mr-2 group-hover/btn:-translate-x-1' : 'ml-2'}
                  `} />
                </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className={`
            text-lg text-gray-600 mb-8
            ${isRTL ? 'font-arabic' : 'font-english'}
          `}>
            {t('services.cta_text')}
          </p>
          <button className="btn-primary group">
            {t('services.cta_button')}
            <ArrowIcon className={`
              w-5 h-5 transition-transform duration-200 
              group-hover:translate-x-1
              ${isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}
            `} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;