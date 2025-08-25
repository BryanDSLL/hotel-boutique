'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const ExperienceCarousel = () => {
  const carouselRef = useRef(null);
  const textRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const experiences = [
    {
      image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: "Gastronomia Local",
      description: "Sabores autênticos com ingredientes regionais"
    },
    {
      image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: "Spa Revigorante",
      description: "Momentos de relaxamento e bem-estar"
    },
    {
      image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: "Piscina com Vista",
      description: "Contemplação infinita das montanhas"
    },
    {
      image: "https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: "Trilhas Naturais",
      description: "Explore a natureza em sua forma mais pura"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Auto-advance slides
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % experiences.length);
      }, 5000);

      return () => clearInterval(interval);
    }, carouselRef);

    return () => ctx.revert();
  }, [experiences.length]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text on slide change
      gsap.set(textRef.current, { opacity: 0, y: 20 });
      gsap.to(textRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.3
      });
    }, carouselRef);

    return () => ctx.revert();
  }, [currentSlide]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section ref={carouselRef} className="py-20 bg-stone-100">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-deep mb-4">
            Experiências <span className="text-gold-muted">Inesquecíveis</span>
          </h2>
          <p className="font-lato text-lg text-charcoal max-w-2xl mx-auto">
            Cada momento é uma oportunidade para criar memórias únicas
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full h-96 sm:h-128 rounded-2xl overflow-hidden shadow-2xl">
          {/* Images */}
          <div className="relative w-full h-full">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
            ))}
          </div>

          {/* Text Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
            <div ref={textRef} className="text-white">
              <h3 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
                {experiences[currentSlide].title}
              </h3>
              <p className="font-lato text-base sm:text-lg opacity-90 max-w-md">
                {experiences[currentSlide].description}
              </p>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="absolute bottom-6 right-6 flex space-x-2">
            {experiences.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-gold-muted scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Experience Grid - Mobile Indicators */}
        <div className="mt-8 grid grid-cols-4 gap-4 md:hidden">
          {experiences.map((experience, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`p-3 rounded-lg text-center transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-emerald-deep text-white'
                  : 'bg-white text-charcoal hover:bg-emerald-50'
              }`}
            >
              <p className="font-lato text-xs font-medium">
                {experience.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceCarousel;