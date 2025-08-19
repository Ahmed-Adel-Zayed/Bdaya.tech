import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, Globe, CheckCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const ContactSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

      // Form animation
      gsap.fromTo(formRef.current, 
        { opacity: 0, x: isRTL ? 50 : -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Info animation
      gsap.fromTo(infoRef.current, 
        { opacity: 0, x: isRTL ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: infoRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isRTL]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = t('contact.form.errors.name_required');
    }
    
    if (!formData.email.trim()) {
      newErrors.email = t('contact.form.errors.email_required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('contact.form.errors.email_invalid');
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = t('contact.form.errors.subject_required');
    }
    
    if (!formData.message.trim()) {
      newErrors.message = t('contact.form.errors.message_required');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      titleKey: 'email',
      value: 'info@bdaya.tech',
      link: 'mailto:info@bdaya.tech'
    },
    {
      icon: Phone,
      titleKey: 'phone',
      value: '+966 50 123 4567',
      link: 'tel:+966501234567'
    },
    {
      icon: MapPin,
      titleKey: 'address',
      value: t('contact.info.address_value'),
      link: 'https://maps.google.com'
    },
    {
      icon: Clock,
      titleKey: 'hours',
      value: t('contact.info.hours_value'),
      link: null
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className="section-padding relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
      </div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className={`
              text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent
              tracking-tight drop-shadow-2xl
              ${isRTL ? 'font-arabic' : 'font-english'}
            `}
          >
            {t('contact.title')}
          </h2>
          <p className={`
            text-xl text-gray-300 max-w-3xl mx-auto font-medium
            ${isRTL ? 'font-arabic' : 'font-english'}
          `}>
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div ref={formRef} className="order-2 lg:order-1">
            <div className="glass-dark rounded-3xl p-8 md:p-10 border border-white/10 backdrop-blur-xl shadow-2xl">
              <h3 className={`
                text-2xl font-bold mb-6 text-white
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('contact.form.title')}
              </h3>
              
              {isSubmitted ? (
                <div className="text-center py-12 glass-dark rounded-xl border border-green-400/20 backdrop-blur-xl">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h4 className={`
                    text-xl font-bold text-white mb-2
                    ${isRTL ? 'font-arabic' : 'font-english'}
                  `}>
                    {t('contact.form.success_title')}
                  </h4>
                  <p className={`
                    text-gray-300 font-medium
                    ${isRTL ? 'font-arabic' : 'font-english'}
                  `}>
                    {t('contact.form.success_message')}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label 
                      htmlFor="name" 
                      className={`
                        block text-sm font-medium text-gray-300 mb-2
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}
                    >
                      {t('contact.form.name')} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`
                        w-full px-4 py-3 glass-dark border border-white/20 rounded-xl 
                        focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 
                        transition-all duration-300 text-white placeholder-gray-400
                        backdrop-blur-xl hover:border-white/30
                        ${errors.name ? 'border-red-400' : ''}
                        ${isRTL ? 'text-right font-arabic' : 'font-english'}
                      `}
                      placeholder={t('contact.form.name_placeholder')}
                    />
                    {errors.name && (
                      <p className={`
                        text-red-400 text-sm mt-1 font-medium
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label 
                      htmlFor="email" 
                      className={`
                        block text-sm font-medium text-gray-300 mb-2
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}
                    >
                      {t('contact.form.email')} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`
                        w-full px-4 py-3 glass-dark border border-white/20 rounded-xl 
                        focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 
                        transition-all duration-300 text-white placeholder-gray-400
                        backdrop-blur-xl hover:border-white/30
                        ${errors.email ? 'border-red-400' : ''}
                        ${isRTL ? 'text-right font-arabic' : 'font-english'}
                      `}
                      placeholder={t('contact.form.email_placeholder')}
                    />
                    {errors.email && (
                      <p className={`
                        text-red-400 text-sm mt-1 font-medium
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label 
                      htmlFor="phone" 
                      className={`
                        block text-sm font-medium text-gray-300 mb-2
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}
                    >
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`
                        w-full px-4 py-3 glass-dark border border-white/20 rounded-xl 
                        focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 
                        transition-all duration-300 text-white placeholder-gray-400
                        backdrop-blur-xl hover:border-white/30
                        ${isRTL ? 'text-right font-arabic' : 'font-english'}
                      `}
                      placeholder={t('contact.form.phone_placeholder')}
                    />
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label 
                      htmlFor="subject" 
                      className={`
                        block text-sm font-medium text-gray-300 mb-2
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}
                    >
                      {t('contact.form.subject')} *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`
                        w-full px-4 py-3 glass-dark border border-white/20 rounded-xl 
                        focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 
                        transition-all duration-300 text-white placeholder-gray-400
                        backdrop-blur-xl hover:border-white/30
                        ${errors.subject ? 'border-red-400' : ''}
                        ${isRTL ? 'text-right font-arabic' : 'font-english'}
                      `}
                      placeholder={t('contact.form.subject_placeholder')}
                    />
                    {errors.subject && (
                      <p className={`
                        text-red-400 text-sm mt-1 font-medium
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}>
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label 
                      htmlFor="message" 
                      className={`
                        block text-sm font-medium text-gray-300 mb-2
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}
                    >
                      {t('contact.form.message')} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`
                        w-full px-4 py-3 glass-dark border border-white/20 rounded-xl 
                        focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 
                        transition-all duration-300 resize-none text-white placeholder-gray-400
                        backdrop-blur-xl hover:border-white/30
                        ${errors.message ? 'border-red-400' : ''}
                        ${isRTL ? 'text-right font-arabic' : 'font-english'}
                      `}
                      placeholder={t('contact.form.message_placeholder')}
                    />
                    {errors.message && (
                      <p className={`
                        text-red-400 text-sm mt-1 font-medium
                        ${isRTL ? 'font-arabic text-right' : 'font-english'}
                      `}>
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`
                      w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 
                      text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 
                      flex items-center justify-center gap-2 disabled:opacity-50 
                      disabled:cursor-not-allowed hover:shadow-2xl hover:scale-105
                      border border-white/20 backdrop-blur-xl
                      ${isRTL ? 'font-arabic' : 'font-english'}
                    `}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('contact.form.sending')}
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {t('contact.form.send')}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div ref={infoRef} className="order-1 lg:order-2">
            <div className="space-y-8">
              <div>
                <h3 className={`
                  text-3xl font-bold mb-6 bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent
                  ${isRTL ? 'font-arabic' : 'font-english'}
                `}>
                  {t('contact.info.title')}
                </h3>
                <p className={`
                  text-gray-300 leading-relaxed font-medium
                  ${isRTL ? 'font-arabic' : 'font-english'}
                `}>
                  {t('contact.info.description')}
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  const content = (
                    <div className="flex items-start gap-4 p-6 glass-dark rounded-2xl shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 border border-white/10 backdrop-blur-xl hover:scale-105">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <h4 className={`
                          font-bold text-white mb-1
                          ${isRTL ? 'font-arabic' : 'font-english'}
                        `}>
                          {t(`contact.info.${info.titleKey}`)}
                        </h4>
                        <p className={`
                          text-gray-300 font-medium
                          ${isRTL ? 'font-arabic' : 'font-english'}
                        `}>
                          {info.value}
                        </p>
                      </div>
                    </div>
                  );

                  return info.link ? (
                    <a
                      key={index}
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : undefined}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block hover:scale-105 transition-transform duration-300"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={index}>
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="pt-8">
                <h4 className={`
                  font-bold text-white mb-4
                  ${isRTL ? 'font-arabic' : 'font-english'}
                `}>
                  {t('contact.social.title')}
                </h4>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 glass-dark border border-white/20 rounded-xl flex items-center justify-center text-cyan-400 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 hover:scale-110 backdrop-blur-xl"
                    aria-label="LinkedIn"
                  >
                    <Globe className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 glass-dark border border-white/20 rounded-xl flex items-center justify-center text-cyan-400 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 hover:scale-110 backdrop-blur-xl"
                    aria-label="GitHub"
                  >
                    <Globe className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 glass-dark border border-white/20 rounded-xl flex items-center justify-center text-cyan-400 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 hover:scale-110 backdrop-blur-xl"
                    aria-label="Twitter"
                  >
                    <Globe className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;