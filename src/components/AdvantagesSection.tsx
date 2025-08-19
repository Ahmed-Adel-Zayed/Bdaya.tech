import React, { useEffect, useRef } from 'react';
import { Clock, Shield, Users, Trophy, Zap, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Advantage {
  icon: React.ComponentType<{ className?: string }>;
  titleKey: string;
  descriptionKey: string;
  statKey: string;
  statValue: string;
  color: string;
}

const AdvantagesSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const advantages: Advantage[] = [
    {
      icon: Clock,
      titleKey: 'fast_delivery',
      descriptionKey: 'fast_delivery_desc',
      statKey: 'delivery_time',
      statValue: '48h',
      color: 'primary',
    },
    {
      icon: Shield,
      titleKey: 'security',
      descriptionKey: 'security_desc',
      statKey: 'security_level',
      statValue: '99.9%',
      color: 'secondary',
    },
    {
      icon: Users,
      titleKey: 'expert_team',
      descriptionKey: 'expert_team_desc',
      statKey: 'team_experience',
      statValue: '5+',
      color: 'accent',
    },
    {
      icon: Trophy,
      titleKey: 'quality',
      descriptionKey: 'quality_desc',
      statKey: 'success_rate',
      statValue: '100%',
      color: 'primary',
    },
    {
      icon: Zap,
      titleKey: 'performance',
      descriptionKey: 'performance_desc',
      statKey: 'speed_improvement',
      statValue: '3x',
      color: 'secondary',
    },
    {
      icon: HeartHandshake,
      titleKey: 'support',
      descriptionKey: 'support_desc',
      statKey: 'support_availability',
      statValue: '24/7',
      color: 'accent',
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
          { opacity: 0, y: 60, rotationY: 15 },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Stats counter animation
      const statElements = statsRef.current?.querySelectorAll('.stat-number');
      if (statElements) {
        statElements.forEach((element) => {
          const finalValue = element.textContent || '0';
          const isPercentage = finalValue.includes('%');
          const isTime = finalValue.includes('h');
          const isMultiplier = finalValue.includes('x');
          const isPlus = finalValue.includes('+');
          
          const numericValue = parseFloat(finalValue.replace(/[^0-9.]/g, ''));
          
          gsap.fromTo(element, 
            { textContent: 0 },
            {
              textContent: numericValue,
              duration: 2,
              ease: "power2.out",
              snap: { textContent: isPercentage || isTime || isMultiplier ? 0.1 : 1 },
              onUpdate: function() {
                const currentValue = parseFloat(this.targets()[0].textContent);
                let displayValue = currentValue.toString();
                
                if (isPercentage) displayValue += '%';
                else if (isTime) displayValue += 'h';
                else if (isMultiplier) displayValue += 'x';
                else if (isPlus) displayValue += '+';
                
                this.targets()[0].textContent = displayValue;
              },
              scrollTrigger: {
                trigger: element,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="section-padding bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-20 w-40 h-40 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-10 left-20 w-32 h-32 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full blur-xl animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/3 left-1/3 w-60 h-60 bg-gradient-to-br from-purple-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
      </div>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className={`
              text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent
              tracking-tight drop-shadow-lg
              ${isRTL ? 'font-arabic' : 'font-english'}
            `}
          >
            {t('advantages.title')}
          </h2>
          <p className={`
            text-xl text-gray-300 max-w-3xl mx-auto font-medium
            ${isRTL ? 'font-arabic' : 'font-english'}
          `}>
            {t('advantages.subtitle')}
          </p>
        </div>

        {/* Advantages Grid */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {advantages.map((advantage, index) => {
            const IconComponent = advantage.icon;
            return (
              <div
                key={index}
                className="group glass-dark rounded-2xl p-8 hover:bg-slate-700/60 transition-all duration-500 border border-cyan-400/20 hover:border-purple-400/40 hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25 relative overflow-hidden"
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full -translate-y-12 translate-x-12 opacity-60 group-hover:scale-150 group-hover:rotate-45 transition-all duration-700"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-cyan-400/10 to-purple-400/10 rounded-full translate-y-8 -translate-x-8 group-hover:scale-125 transition-transform duration-500"></div>
                
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl mb-6 flex items-center justify-center relative z-10 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 backdrop-blur-sm border border-purple-400/30 group-hover:bg-gradient-to-br group-hover:from-purple-500/30 group-hover:to-cyan-500/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-purple-500/25">
                  <IconComponent className="w-8 h-8 text-purple-300 group-hover:text-cyan-300 transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className={`
                  text-xl font-bold mb-4 text-white group-hover:text-cyan-300 transition-colors duration-300 relative z-10
                  ${isRTL ? 'font-arabic text-right' : 'font-english text-left'}
                `}>
                  {t(`advantages.${advantage.titleKey}`)}
                </h3>

                {/* Description */}
                <p className={`
                  text-gray-300 mb-6 leading-relaxed relative z-10 group-hover:text-gray-200 transition-colors duration-300
                  ${isRTL ? 'font-arabic text-right' : 'font-english text-left'}
                `}>
                  {t(`advantages.${advantage.descriptionKey}`)}
                </p>

                {/* Stat */}
                <div className="relative z-10">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2 stat-number group-hover:scale-110 transition-transform duration-300">
                    {advantage.statValue}
                  </div>
                  <div className={`
                    text-sm text-gray-400 font-medium group-hover:text-gray-300 transition-colors duration-300
                    ${isRTL ? 'font-arabic text-right' : 'font-english text-left'}
                  `}>
                    {t(`advantages.${advantage.statKey}`)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Overall Stats */}
        <div 
          ref={statsRef}
          className="glass-dark rounded-2xl p-8 border border-purple-400/20 relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5"></div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-full -translate-y-16 translate-x-16 blur-xl"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div className="text-center group">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2 stat-number group-hover:scale-110 transition-transform duration-300">50+</div>
              <div className={`
                text-gray-300 font-medium group-hover:text-white transition-colors duration-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('advantages.stats.projects')}
              </div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2 stat-number group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className={`
                text-gray-300 font-medium group-hover:text-white transition-colors duration-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('advantages.stats.satisfaction')}
              </div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2 stat-number group-hover:scale-110 transition-transform duration-300">5+</div>
              <div className={`
                text-gray-300 font-medium group-hover:text-white transition-colors duration-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('advantages.stats.years')}
              </div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2 stat-number group-hover:scale-110 transition-transform duration-300">24/7</div>
              <div className={`
                text-gray-300 font-medium group-hover:text-white transition-colors duration-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('advantages.stats.support')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;