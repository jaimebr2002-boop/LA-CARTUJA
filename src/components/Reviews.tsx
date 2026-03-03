import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const reviews = [
  // SLIDE 1
  { id: 1, name: 'Marta', text: 'Nuestro sitio de confianza siempre que venimos a Benidorm. Camareros atentos y comida espectacular. Cantidad generosa y precio más que razonable. Volvemos sin dudarlo.', isLocalGuide: true },
  { id: 2, name: 'David Piquer', text: 'Sitio increíble. Servicio de maravilla y comida espectacular. Casi sin esperas. Variedad enorme y todo perfectamente organizado.', isLocalGuide: false },
  { id: 3, name: 'Silvia Franco Quintero', text: 'Superó nuestras expectativas. Fuimos 6 personas y todo estuvo perfecto. Calidad excelente y trato impecable.', isLocalGuide: true },
  // SLIDE 2
  { id: 4, name: 'Isis María Morejon', text: 'La comida, la atención y el lugar nos encantaron. Volveremos seguro.', isLocalGuide: false },
  { id: 5, name: 'Gian L', text: 'Menú excelente, opciones variadas y proporciones generosas. El arroz, totalmente exquisito.', isLocalGuide: true },
  { id: 6, name: 'Beatriz Cano', text: 'Un clásico que nunca falla. Siempre que estamos en Benidorm repetimos.', isLocalGuide: false },
  // SLIDE 3
  { id: 7, name: 'Rafa Martin900', text: 'Excelente servicio, comida muy buena y abundante. Hay que reservar porque se llena.', isLocalGuide: true },
  { id: 8, name: 'Alba Pérez García', text: 'Un 10. Marisco muy fresco, carne tierna y postres deliciosos.', isLocalGuide: false },
  { id: 9, name: 'Aaron Asturias', text: 'Raciones abundantes, comida muy rica y servicio rápido. Totalmente recomendable.', isLocalGuide: true },
  // SLIDE 4
  { id: 10, name: 'LHR', text: 'Nuestro restaurante favorito cuando vamos a Benidorm. Increíbles tapas y calidad a buen precio.', isLocalGuide: false },
  { id: 11, name: 'Javier Arévalo', text: 'Si quieres buen marisco con buena relación calidad-precio este es tu sitio. Imprescindible en Benidorm.', isLocalGuide: true },
  { id: 12, name: 'Lupe Pajares', text: 'Todo estaba buenísimo. Rápidos y excelente relación calidad-precio.', isLocalGuide: false },
  // SLIDE 5
  { id: 13, name: 'Ramona Saiz', text: 'Muy buena relación calidad-precio. Servicio rápido y local amplio y acogedor.', isLocalGuide: true },
  { id: 14, name: 'Fredy', text: 'Hicimos cola pero mereció la pena. Platos generosos y deliciosos.', isLocalGuide: false },
  { id: 15, name: 'Laura M', text: 'Repetimos cada vez que vamos. Raciones abundantes y personal súper amable.', isLocalGuide: true },
  // SLIDE 6
  { id: 16, name: 'Catherine Alexander', text: 'Solo hacía falta ver lo lleno que estaba. Producto de primera y trato excelente.', isLocalGuide: false },
  { id: 17, name: 'M. Fénix', text: 'Variedad amplia, menú recomendado y calidad de producto excepcional.', isLocalGuide: true },
  { id: 18, name: 'Nidia Arias', text: 'Arroz con bogavante espectacular. Atención exquisita. Lo mejor de Benidorm.', isLocalGuide: false },
  // SLIDE 7
  { id: 19, name: 'Rosanna Zabala', text: 'Todo de 10. Comida espectacular y trato excelente.', isLocalGuide: true },
  { id: 20, name: 'Victoria Corrales', text: 'Mariscadas buenísimas. Bueno, bonito y barato. Merece la pena la espera.', isLocalGuide: false },
  { id: 21, name: 'Carlos Fernández', text: 'Menú muy variado, buena cantidad y camareros siempre con una sonrisa.', isLocalGuide: true },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerSlide(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerSlide(2);
      } else {
        setItemsPerSlide(3);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides = Math.ceil(reviews.length / itemsPerSlide);

  useEffect(() => {
    if (currentIndex >= totalSlides) {
      setCurrentIndex(0);
    }
  }, [totalSlides, currentIndex]);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 10000);
    return () => clearInterval(timer);
  }, [isHovered, totalSlides]);

  const visibleReviews = reviews.slice(
    currentIndex * itemsPerSlide,
    (currentIndex + 1) * itemsPerSlide
  );

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-navy mb-8">Lo que dicen nuestros clientes</h2>
          
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={22} fill={i < 4 ? "currentColor" : "none"} className={i === 4 ? "text-gold/40" : ""} />
              ))}
            </div>
            <p className="text-xl font-serif text-navy">4,4 en Google</p>
            <p className="text-sm text-navy-light/60 italic font-serif">Más de 5.400 reseñas verificadas</p>
          </div>
          <div className="w-24 h-[1px] bg-wine mx-auto mt-8"></div>
        </motion.div>

        <div 
          className="relative min-h-[280px] mb-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md text-navy hover:text-wine hover:scale-110 transition-all border border-navy/5"
            aria-label="Reseñas anteriores"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md text-navy hover:text-wine hover:scale-110 transition-all border border-navy/5"
            aria-label="Siguientes reseñas"
          >
            <ChevronRight size={24} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {visibleReviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-[#FAFAF8] p-8 rounded-lg shadow-sm border border-navy/5 flex flex-col h-full"
                >
                  <div className="flex text-gold mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" className="mr-1" />
                    ))}
                  </div>
                  <p className="text-navy-light/80 font-serif italic mb-6 flex-grow leading-relaxed text-lg">
                    "{review.text}"
                  </p>
                  <div className="mt-auto pt-4 border-t border-navy/10">
                    <p className="font-medium text-navy">{review.name}</p>
                    {review.isLocalGuide && (
                      <p className="text-xs text-navy-light/50 mt-1 uppercase tracking-wider">Local Guide</p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="flex justify-center space-x-2 mb-16">
          {[...Array(totalSlides)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                currentIndex === i ? 'w-8 bg-wine' : 'w-4 bg-navy/20 hover:bg-navy/40'
              }`}
              aria-label={`Ir a la diapositiva ${i + 1}`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="https://www.google.es/maps/place/La+Cartuja/@38.5399247,-0.1233563,16z/data=!3m1!5s0xd6204efad13171d:0x859bb33db0638cb3!4m17!1m8!3m7!1s0xd6204c6af115235:0xd477ed11db089f70!2sLa+Cartuja!8m2!3d38.539944!4d-0.123267!10e5!16s%2Fg%2F1hc5ckpdm!3m7!1s0xd6204c6af115235:0xd477ed11db089f70!8m2!3d38.539944!4d-0.123267!9m1!1b1!16s%2Fg%2F1hc5ckpdm?hl=es&entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3 border border-navy text-navy hover:bg-navy hover:text-white rounded-full font-medium uppercase tracking-widest transition-colors text-sm text-center"
          >
            Dejar reseña en Google Maps
          </a>
          <a 
            href="https://www.tripadvisor.co/UserReviewEdit-g187525-d7594343-La_Cartuja-Benidorm_Costa_Blanca_Province_of_Alicante_Valencian_Community.html" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3 bg-wine hover:bg-wine-light text-white rounded-full font-medium uppercase tracking-widest transition-colors shadow-md text-sm text-center"
          >
            Dejar reseña en TripAdvisor
          </a>
        </div>
      </div>
    </section>
  );
}
