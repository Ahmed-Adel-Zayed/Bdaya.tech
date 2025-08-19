import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  titleKey: string;
  descriptionKey: string;
  image: string;
  technologies: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
}

const PortfolioSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = ['all', 'web', 'mobile', 'ai', 'cloud'];

  const projects: Project[] = [
    {
      id: '1',
      titleKey: 'ecommerce_platform',
      descriptionKey: 'ecommerce_platform_desc',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20ecommerce%20website%20interface%20with%20clean%20design%20shopping%20cart%20product%20grid%20professional%20ui%20ux&image_size=landscape_4_3',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'web',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: '2',
      titleKey: 'mobile_banking_app',
      descriptionKey: 'mobile_banking_app_desc',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20banking%20app%20interface%20modern%20fintech%20design%20dashboard%20transactions%20clean%20ui&image_size=portrait_4_3',
      technologies: ['React Native', 'Firebase', 'Redux'],
      category: 'mobile',
      liveUrl: '#',
    },
    {
      id: '3',
      titleKey: 'ai_chatbot',
      descriptionKey: 'ai_chatbot_desc',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=ai%20chatbot%20interface%20modern%20chat%20application%20artificial%20intelligence%20conversation%20ui&image_size=landscape_4_3',
      technologies: ['Python', 'TensorFlow', 'FastAPI'],
      category: 'ai',
      githubUrl: '#',
    },
    {
      id: '4',
      titleKey: 'cloud_dashboard',
      descriptionKey: 'cloud_dashboard_desc',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cloud%20computing%20dashboard%20interface%20server%20monitoring%20analytics%20charts%20modern%20admin%20panel&image_size=landscape_4_3',
      technologies: ['Vue.js', 'AWS', 'Docker'],
      category: 'cloud',
      liveUrl: '#',
    },
    {
      id: '5',
      titleKey: 'portfolio_website',
      descriptionKey: 'portfolio_website_desc',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20portfolio%20website%20design%20modern%20layout%20showcase%20gallery%20professional%20presentation&image_size=landscape_4_3',
      technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
      category: 'web',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      id: '6',
      titleKey: 'fitness_tracker',
      descriptionKey: 'fitness_tracker_desc',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fitness%20tracking%20mobile%20app%20interface%20health%20wellness%20workout%20statistics%20modern%20design&image_size=portrait_4_3',
      technologies: ['Flutter', 'Firebase', 'HealthKit'],
      category: 'mobile',
      liveUrl: '#',
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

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

      // Filters animation
      const filterButtons = filtersRef.current?.children;
      if (filterButtons) {
        gsap.fromTo(filterButtons,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: filtersRef.current,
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

  useEffect(() => {
    // Animate project cards when filter changes
    const cards = gridRef.current?.children;
    if (cards) {
      gsap.fromTo(cards,
        { opacity: 0, scale: 0.8, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.1,
        }
      );
    }
  }, [filteredProjects]);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section 
      ref={sectionRef}
      id="portfolio" 
      className="section-padding bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-48 h-48 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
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
            {t('portfolio.title')}
          </h2>
          <p className={`
            text-xl text-gray-300 max-w-3xl mx-auto font-medium
            ${isRTL ? 'font-arabic' : 'font-english'}
          `}>
            {t('portfolio.subtitle')}
          </p>
        </div>

        {/* Filter Buttons */}
        <div 
          ref={filtersRef}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleFilterChange(category)}
              className={`
                px-8 py-4 rounded-2xl font-bold transition-all duration-300 border backdrop-blur-sm
                ${isRTL ? 'font-arabic' : 'font-english'}
                ${
                  activeFilter === category
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25 scale-105 border-purple-400/50'
                    : 'glass-dark text-gray-300 hover:text-white border-purple-400/20 hover:border-cyan-400/40 hover:scale-105 hover:bg-slate-700/60'
                }
              `}
            >
              {t(`portfolio.categories.${category}`)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group glass-dark rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 border border-purple-400/20 hover:border-cyan-400/40 backdrop-blur-xl hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={t(`portfolio.${project.titleKey}`)}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-purple-900/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>
                
                {/* Project Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
                      aria-label="View live project"
                    >
                      <ExternalLink className="w-5 h-5 text-gray-700" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
                      aria-label="View source code"
                    >
                      <Github className="w-5 h-5 text-gray-700" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8">
                {/* Title */}
                <h3 className={`
                  text-2xl font-bold mb-4 text-white group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300
                  ${isRTL ? 'font-arabic text-right' : 'font-english text-left'}
                `}>
                  {t(`portfolio.${project.titleKey}`)}
                </h3>

                {/* Description */}
                <p className={`
                  text-gray-300 mb-6 leading-relaxed font-medium
                  ${isRTL ? 'font-arabic text-right' : 'font-english text-left'}
                `}>
                  {t(`portfolio.${project.descriptionKey}`)}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-3 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-cyan-300 text-sm rounded-full border border-purple-400/30 backdrop-blur-sm font-medium hover:scale-105 transition-transform duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Learn More */}
                <button className={`
                  group/btn flex items-center text-primary-600 
                  hover:text-primary-700 font-medium transition-colors duration-200
                  ${isRTL ? 'flex-row-reverse font-arabic' : 'font-english'}
                `}>
                  <span>{t('portfolio.view_project')}</span>
                  <ArrowIcon className={`
                    w-4 h-4 transition-transform duration-200 
                    group-hover/btn:translate-x-1
                    ${isRTL ? 'mr-2 group-hover/btn:-translate-x-1' : 'ml-2'}
                  `} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="glass-dark rounded-3xl p-12 border border-purple-400/20 backdrop-blur-xl relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5"></div>
            <div className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-cyan-400/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-gradient-to-br from-cyan-400/10 to-purple-400/10 rounded-full blur-xl"></div>
            
            <div className="relative z-10">
              <h3 className={`
                text-3xl md:text-4xl font-black mb-6 bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('portfolio.cta.title')}
              </h3>
              <p className={`
                text-gray-300 mb-8 max-w-2xl mx-auto text-lg font-medium
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('portfolio.cta.description')}
              </p>
              <button className={`
                bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-10 py-5 rounded-2xl font-bold text-lg
                hover:from-purple-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105
                shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30
                ${isRTL ? 'font-arabic' : 'font-english'}
              `}>
                {t('portfolio.cta.button')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;