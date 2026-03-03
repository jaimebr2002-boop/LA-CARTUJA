import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images */}
          <div className="relative">
            <motion.img 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1772581644/lucebenidorm_ayuntamientobenidorm_benidorm_t7whdy.jpg" 
              alt="Restaurante La Cartuja" 
              className="rounded-2xl w-full h-[500px] object-cover shadow-xl relative z-10"
              referrerPolicy="no-referrer"
            />
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-wine rounded-bl-3xl z-0"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-gold rounded-tr-3xl z-0"></div>
          </div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-wine font-semibold uppercase tracking-widest text-sm mb-3">Nuestra Historia</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6 leading-tight">
              Tradición Mediterránea en el corazón de <span className="italic text-gold">Benidorm</span>
            </h2>
            
            <div className="space-y-4 text-navy-light/80 font-light leading-relaxed">
              <p>
                En La Cartuja, llevamos años perfeccionando el arte de la cocina mediterránea. Nuestra especialización en arroces y mariscos no es solo un trabajo, es una pasión que se refleja en cada plato que servimos.
              </p>
              <p>
                Trabajamos exclusivamente con producto fresco de la más alta calidad, seleccionado diariamente para garantizar que el auténtico sabor del mar llegue a tu mesa.
              </p>
              <p>
                Ubicados en una zona privilegiada de Benidorm, ofrecemos un ambiente informal pero de calidad excepcional, donde tanto locales como visitantes internacionales se sienten como en casa mientras disfrutan de la verdadera gastronomía de la costa.
              </p>
            </div>

            <div className="mt-10">
              <a 
                href="#menu" 
                className="inline-flex items-center text-wine font-medium uppercase tracking-wider hover:text-wine-light transition-colors group"
              >
                Descubre nuestra carta
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
