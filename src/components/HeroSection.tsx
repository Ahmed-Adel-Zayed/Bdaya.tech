import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, Code, Zap, Globe } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import gsap from 'gsap';

const HeroSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([titleRef.current, subtitleRef.current, ctaRef.current], {
        opacity: 0,
        y: 50,
      });
      
      gsap.set(iconsRef.current, {
        opacity: 0,
        scale: 0.8,
      });

      // Animation timeline
      const tl = gsap.timeline({ delay: 0.5 });
      
      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      })
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.5")
      .to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.3")
      .to(iconsRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
      }, "-=0.2");

      // Floating animation for icons
      gsap.to(iconsRef.current?.children || [], {
        y: -10,
        duration: 2,
        ease: "power2.inOut",
        stagger: 0.2,
        repeat: -1,
        yoyo: true,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section 
      ref={heroRef}
      id="home" 
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden"
    >
      {/* Modern geometric background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div>
      </div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg rotate-45 opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute bottom-20 left-20 w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 transform rotate-12 opacity-25 animate-spin-slow"></div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 
            ref={titleRef}
            className={`
              text-6xl md:text-8xl font-black mb-8 
              bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 
              bg-clip-text text-transparent leading-tight tracking-tight
              ${isRTL ? 'font-arabic' : 'font-english'}
              drop-shadow-2xl
            `}
          >
            {t('hero.title')}
          </h1>

          {/* Subtitle */}
          <p 
            ref={subtitleRef}
            className={`
              text-2xl md:text-3xl text-gray-300 mb-12 leading-relaxed font-light
              ${isRTL ? 'font-arabic' : 'font-english'}
              max-w-3xl mx-auto
            `}
          >
            {t('hero.subtitle')}
          </p>

          {/* CTA Buttons */}
          <div 
            ref={ctaRef}
            className={`
              flex flex-col sm:flex-row gap-6 justify-center items-center mb-16
              ${isRTL ? 'sm:flex-row-reverse' : ''}
            `}
          >
            <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
              <span className="relative z-10 flex items-center gap-3">
                {t('hero.cta.primary')}
                <ArrowIcon className={`
                  w-5 h-5 transition-transform duration-300 
                  ${isRTL ? 'group-hover:-translate-x-2' : 'group-hover:translate-x-2'}
                `} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button className="px-8 py-4 border-2 border-gray-400 text-gray-300 font-semibold rounded-xl hover:border-purple-400 hover:text-purple-400 transition-all duration-300 hover:scale-105">
              {t('hero.cta.secondary')}
            </button>
          </div>

          {/* Feature Icons */}
          <div 
            ref={iconsRef}
            className="flex justify-center items-center gap-12 md:gap-16"
          >
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 group-hover:shadow-cyan-500/50">
                <Code className="w-10 h-10 text-white" />
              </div>
              <span className={`
                text-base font-semibold text-gray-300 group-hover:text-cyan-400 transition-colors duration-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('hero.features.development')}
              </span>
            </div>

            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-600 rounded-2xl shadow-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 group-hover:shadow-purple-500/50">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <span className={`
                text-base font-semibold text-gray-300 group-hover:text-purple-400 transition-colors duration-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('hero.features.performance')}
              </span>
            </div>

            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 group-hover:shadow-green-500/50">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <span className={`
                text-base font-semibold text-gray-300 group-hover:text-green-400 transition-colors duration-300
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('hero.features.global')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Modern scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-gray-400 rounded-full flex justify-center bg-black/20 backdrop-blur-sm">
          <div className="w-2 h-4 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;