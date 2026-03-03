import { Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-light text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <img 
              src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1772581467/251102180_4432968060105589_5493622387424374177_n_u9fbw0.jpg" 
              alt="La Cartuja Logo" 
              className="h-16 w-auto rounded-full mb-6 border-2 border-white/10"
              referrerPolicy="no-referrer"
            />
            <p className="text-white/70 font-light text-sm leading-relaxed mb-6">
              El auténtico sabor del Mediterráneo en Benidorm. Especialistas en arroces, mariscos y momentos inolvidables.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/LaCartujaBenidormOficial/photos?locale=es_ES" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform bg-white rounded-full p-1">
                <Facebook size={24} color="#1877F2" strokeWidth={1.5} fill="#1877F2" />
              </a>
              <a href="https://www.instagram.com/restaurante_la_cartuja_oficial/?hl=es" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform bg-white rounded-full p-1">
                <Instagram size={24} color="#E1306C" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Contacto</h4>
            <ul className="space-y-3 text-white/70 font-light text-sm">
              <li>Avenida del Doctor Orts Llorca, 20</li>
              <li>03502 Benidorm, Alicante</li>
              <li className="pt-2">
                <a href="tel:+34966806000" className="hover:text-white transition-colors">
                  966 806 000
                </a>
              </li>
              <li>info@restaurantelacartuja.com</li>
            </ul>
          </div>

          {/* Schedule */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-medium mb-6">Horario</h4>
            <ul className="space-y-3 text-white/70 font-light text-sm">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white font-medium">Lunes:</span> 
                <span className="text-wine-light font-medium">Cerrado</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white font-medium">Martes - Viernes:</span> 
                <span>13:00 – 16:00 / 19:00 – 24:00</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="text-white font-medium">Sábado - Domingo:</span> 
                <span>13:00 – 16:00 / 19:30 – 24:00</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Enlaces</h4>
            <ul className="space-y-3 text-white/70 font-light text-sm">
              <li><a href="#reservation" className="hover:text-white transition-colors">Reservar Mesa</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Ver Carta</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Aviso Legal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Cookies</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/50 text-xs font-light mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Restaurante La Cartuja. Todos los derechos reservados.
          </p>
          <p className="text-white/50 text-xs font-light">
            Diseñado con ♥ para Benidorm
          </p>
        </div>
      </div>
    </footer>
  );
}
