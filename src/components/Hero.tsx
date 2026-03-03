import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1515443961218-a51367888e4b?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill={i < 4 ? "currentColor" : "none"} className={i === 4 ? "text-gold/50 fill-gold/50" : ""} />
              ))}
            </div>
            <span className="text-white font-medium tracking-wide">4,4 en Google (5.400+ reseñas)</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 tracking-wide drop-shadow-lg">
            LA CARTUJA
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light max-w-3xl mx-auto mb-10 drop-shadow-md">
            El auténtico sabor del Mediterráneo en Benidorm
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#reservation" 
              className="w-full sm:w-auto px-8 py-4 bg-wine hover:bg-wine-light text-white rounded-full font-medium uppercase tracking-wider transition-all transform hover:scale-105 shadow-lg"
            >
              Reservar mesa
            </a>
            <a 
              href="#menu" 
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-100 text-navy rounded-full font-medium uppercase tracking-wider transition-all shadow-lg"
            >
              Ver carta
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
