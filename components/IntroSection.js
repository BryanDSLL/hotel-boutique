'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const IntroSection = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(textRef.current, { opacity: 0, x: -50 });
      gsap.set(imageRef.current, { opacity: 0, x: 50 });

      // Scroll-triggered animation
      gsap.to(textRef.current, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.to(imageRef.current, {
        opacity: 1,
        x: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-cream">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Column */}
          <div ref={textRef} className="space-y-6">
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-deep mb-6">
              Um Refúgio de 
              <span className="text-gold-muted"> Autenticidade</span>
            </h2>
            
            <p className="font-lato text-lg text-charcoal leading-relaxed">
              No coração das montanhas, o Serenity Mountain Lodge oferece uma experiência única onde cada detalhe foi pensado para proporcionar momentos de pura conexão com a natureza.
            </p>
            
            <p className="font-lato text-lg text-charcoal leading-relaxed">
              Nossa filosofia é simples: criar memórias inesquecíveis através da hospitalidade genuína, do conforto refinado e do respeito pela beleza natural que nos rodeia.
            </p>
            
            <div className="pt-4">
              <a 
                href="#" 
                className="inline-flex items-center font-lato font-semibold text-emerald-deep hover:text-gold-muted transition-colors duration-300"
              >
                Conheça Nossa História
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
          
          {/* Image Column */}
          <div ref={imageRef} className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop"
                alt="Hotel lobby with mountain view"
                className="w-full h-96 sm:h-128 object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent"></div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg max-w-xs">
              <p className="font-lato text-sm text-charcoal font-medium">
                "Um lugar onde a alma encontra paz"
              </p>
              <p className="font-lato text-xs text-sage mt-2">
                - Conde de Arquitectura & Design
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;