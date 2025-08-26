'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CTASection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(contentRef.current, { opacity: 0, y: 40 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        onEnter: () => {
          gsap.to(contentRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
          });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative py-24 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <Image
          src="https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Mountain silhouette"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-8 text-center">
        <div ref={contentRef} className="max-w-4xl mx-auto">
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Planeje Sua Escapada 
            <span className="block text-gold-muted mt-2">Perfeita</span>
          </h2>
          
          <p className="font-lato text-lg sm:text-xl text-white/90 leading-relaxed mb-12 max-w-2xl mx-auto">
            Desperte para vistas espetaculares, saboreie momentos únicos e reconecte-se com o que realmente importa.
          </p>

          {/* Main CTA */}
          <div className="space-y-6 sm:space-y-0 sm:space-x-6 sm:flex sm:justify-center sm:items-center">
            <a 
              href="#" 
              className="inline-block bg-gold-muted text-emerald-deep px-8 py-4 rounded-full font-lato font-bold text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Consultar Disponibilidade e Reservar
            </a>
            
            <a 
              href="#" 
              className="inline-block border-2 border-white text-white px-8 py-4 rounded-full font-lato font-bold text-lg hover:bg-white hover:text-emerald-deep transition-all duration-300 transform hover:scale-105"
            >
              Falar com Especialista
            </a>
          </div>

          {/* Contact Info */}
          <div className="mt-16 grid sm:grid-cols-3 gap-8 text-white/80">
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 mb-3 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <p className="font-lato font-medium">+55 (11) 9999-9999</p>
            </div>
            
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 mb-3 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p className="font-lato font-medium">reservas@hotelboutique.com</p>
            </div>
            
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 mb-3 text-gold-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="font-lato font-medium">Teresópolis, RJ</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;