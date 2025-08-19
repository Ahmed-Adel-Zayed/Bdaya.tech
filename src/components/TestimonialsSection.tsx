import React, { useEffect, useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  id: string;
  nameKey: string;
  positionKey: string;
  companyKey: string;
  contentKey: string;
  rating: number;
  avatar: string;
}

const TestimonialsSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      nameKey: 'client_1_name',
      positionKey: 'client_1_position',
      companyKey: 'client_1_company',
      contentKey: 'client_1_content',
      rating: 5,
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20person%20portrait%20confident%20smile%20corporate%20headshot%20modern%20office%20background&image_size=square',
    },
    {
      id: '2',
      nameKey: 'client_2_name',
      positionKey: 'client_2_position',
      companyKey: 'client_2_company',
      contentKey: 'client_2_content',
      rating: 5,
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=female%20business%20executive%20professional%20portrait%20confident%20leadership%20corporate%20environment&image_size=square',
    },
    {
      id: '3',
      nameKey: 'client_3_name',
      positionKey: 'client_3_position',
      companyKey: 'client_3_company',
      contentKey: 'client_3_content',
      rating: 5,
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=tech%20startup%20founder%20young%20entrepreneur%20casual%20professional%20modern%20workspace&image_size=square',
    },
    {
      id: '4',
      nameKey: 'client_4_name',
      positionKey: 'client_4_position',
      companyKey: 'client_4_company',
      contentKey: 'client_4_content',
      rating: 5,
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=senior%20business%20manager%20experienced%20professional%20corporate%20portrait%20trustworthy%20appearance&image_size=square',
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

      // Carousel animation
      gsap.fromTo(carouselRef.current, 
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Auto-advance carousel
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`
              w-6 h-6 transition-all duration-300
              ${
                i < rating
                  ? 'text-yellow-400 fill-yellow-400 drop-shadow-lg'
                  : 'text-gray-500'
              }
            `}
          />
        ))}
      </div>
    );
  };

  const LeftIcon = isRTL ? ChevronRight : ChevronLeft;
  const RightIcon = isRTL ? ChevronLeft : ChevronRight;

  return (
    <section 
      ref={sectionRef}
      className="section-padding bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-48 h-48 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-purple-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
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
            {t('testimonials.title')}
          </h2>
          <p className={`
            text-xl text-gray-300 max-w-3xl mx-auto font-medium
            ${isRTL ? 'font-arabic' : 'font-english'}
          `}>
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div 
          ref={carouselRef}
          className="relative max-w-4xl mx-auto"
        >
          {/* Main Testimonial Card */}
          <div className="glass-dark rounded-3xl p-8 md:p-12 shadow-2xl shadow-purple-500/20 border border-purple-400/20 relative overflow-hidden backdrop-blur-xl">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full -translate-y-16 translate-x-16 blur-xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full translate-y-12 -translate-x-12 blur-lg"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5"></div>
            
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 opacity-20">
              <Quote className="w-16 h-16 text-cyan-400" />
            </div>

            <div className="relative z-10">
              {/* Rating */}
              <div className="flex justify-center mb-6">
                <div className="flex gap-1">
                  {renderStars(testimonials[currentIndex].rating)}
                </div>
              </div>

              {/* Testimonial Content */}
              <blockquote className={`
                text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 text-center font-medium
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                "{t(`testimonials.${testimonials[currentIndex].contentKey}`)}"
              </blockquote>

              {/* Client Info */}
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[currentIndex].avatar}
                  alt={t(`testimonials.${testimonials[currentIndex].nameKey}`)}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4 className={`
                    text-lg font-bold text-white
                    ${isRTL ? 'font-arabic' : 'font-english'}
                  `}>
                    {t(`testimonials.${testimonials[currentIndex].nameKey}`)}
                  </h4>
                  <p className={`
                    text-gray-300 font-medium
                    ${isRTL ? 'font-arabic' : 'font-english'}
                  `}>
                    {t(`testimonials.${testimonials[currentIndex].positionKey}`)} 
                    <span className="text-primary-600 font-medium">
                      {t(`testimonials.${testimonials[currentIndex].companyKey}`)}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className={`
              absolute top-1/2 -translate-y-1/2 w-12 h-12 glass-dark rounded-full 
              border border-purple-400/30 hover:border-purple-400/50 hover:shadow-xl transition-all duration-200 
              flex items-center justify-center group hover:scale-110 backdrop-blur-xl shadow-lg shadow-purple-500/20
              ${isRTL ? 'right-4 md:-right-6' : 'left-4 md:-left-6'}
            `}
            aria-label="Previous testimonial"
          >
            <LeftIcon className="w-6 h-6 text-cyan-400 group-hover:text-purple-400 transition-colors duration-200" />
          </button>

          <button
            onClick={nextTestimonial}
            className={`
              absolute top-1/2 -translate-y-1/2 w-12 h-12 glass-dark rounded-full 
              border border-purple-400/30 hover:border-purple-400/50 hover:shadow-xl transition-all duration-200 
              flex items-center justify-center group hover:scale-110 backdrop-blur-xl shadow-lg shadow-purple-500/20
              ${isRTL ? 'left-4 md:-left-6' : 'right-4 md:-right-6'}
            `}
            aria-label="Next testimonial"
          >
            <RightIcon className="w-6 h-6 text-cyan-400 group-hover:text-purple-400 transition-colors duration-200" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`
                w-3 h-3 rounded-full transition-all duration-300
                ${
                  index === currentIndex
                    ? 'bg-gradient-to-r from-purple-400 to-cyan-400 scale-125 shadow-lg shadow-purple-500/50'
                    : 'bg-gray-500 hover:bg-gray-400 hover:scale-110'
                }
              `}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 glass-dark rounded-2xl p-8 border border-purple-400/20 backdrop-blur-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: t('testimonials.stats.clients') },
              { number: '98%', label: t('testimonials.stats.satisfaction') },
              { number: '1000+', label: t('testimonials.stats.projects') },
              { number: '24/7', label: t('testimonials.stats.support') }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className={`
                  text-gray-300 font-medium group-hover:text-white transition-colors duration-300
                  ${isRTL ? 'font-arabic' : 'font-english'}
                `}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;