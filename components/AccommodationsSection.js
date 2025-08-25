'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const AccommodationsSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const accommodations = [
    {
      image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Suíte Montanha",
      description: "Vista panorâmica das montanhas com varanda privativa e lareira aconchegante.",
      amenities: ["Vista Montanha", "Varanda Privativa", "Lareira", "Spa Privado"]
    },
    {
      image: "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Chalé Floresta",
      description: "Integração total com a natureza em um ambiente privativo e exclusivo.",
      amenities: ["Casa Inteira", "Cozinha Completa", "Jardim Privado", "Trilha Exclusiva"]
    },
    {
      image: "https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Loft Contemplação",
      description: "Design moderno com elementos naturais e vista de 360° das montanhas.",
      amenities: ["Vista 360°", "Design Moderno", "Terraço", "Banheira de Hidromassagem"]
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      cardsRef.current.forEach(card => {
        gsap.set(card, { opacity: 0, y: 60, scale: 0.9 });
      });

      // Staggered animation
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        onEnter: () => {
          gsap.to(cardsRef.current, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
          });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-deep mb-4">
            Nossas <span className="text-gold-muted">Acomodações</span>
          </h2>
          <p className="font-lato text-lg text-charcoal max-w-2xl mx-auto">
            Cada espaço foi cuidadosamente projetado para proporcionar máximo conforto e conexão com a natureza
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {accommodations.map((accommodation, index) => (
            <div
              key={index}
              ref={addToRefs}
              className="group bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={accommodation.image}
                  alt={accommodation.title}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <h3 className="font-playfair text-xl sm:text-2xl font-bold text-emerald-deep mb-3">
                  {accommodation.title}
                </h3>
                
                <p className="font-lato text-charcoal leading-relaxed mb-4">
                  {accommodation.description}
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {accommodation.amenities.map((amenity, amenityIndex) => (
                    <span
                      key={amenityIndex}
                      className="px-3 py-1 bg-sage/20 text-emerald-deep text-xs font-lato font-medium rounded-full"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <a 
                  href="#" 
                  className="inline-flex items-center justify-center w-full bg-emerald-deep text-white px-6 py-3 rounded-full font-lato font-semibold hover:bg-emerald-800 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                >
                  Ver Detalhes
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccommodationsSection;