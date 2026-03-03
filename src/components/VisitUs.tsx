import { MapPin, Phone, Clock, Check, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function VisitUs() {
  return (
    <section id="visit" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-wine font-semibold uppercase tracking-widest text-sm mb-3">Ubicación</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-navy mb-10">Visítanos</h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="text-wine mt-1 mr-4 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-serif text-xl font-medium text-navy mb-1">Dirección</h3>
                  <a 
                    href="https://www.google.es/maps/place/La+Cartuja/@38.5399482,-0.1258419,1730m/data=!3m3!1e3!4b1!5s0xd6204efad13171d:0x859bb33db0638cb3!4m6!3m5!1s0xd6204c6af115235:0xd477ed11db089f70!8m2!3d38.539944!4d-0.123267!16s%2Fg%2F1hc5ckpdm?hl=es&entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-navy-light/70 font-light hover:text-wine transition-colors block"
                  >
                    Avenida del Doctor Orts Llorca, 20<br />
                    03502 Benidorm, Alicante
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-wine mt-1 mr-4 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-serif text-xl font-medium text-navy mb-1">Teléfono</h3>
                  <a href="tel:+34966806000" className="text-navy-light/70 font-light hover:text-wine transition-colors">
                    966 806 000
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="text-wine mt-1 mr-4 flex-shrink-0" size={24} />
                <div className="w-full">
                  <h3 className="font-serif text-xl font-medium text-navy mb-3">Horario</h3>
                  <ul className="space-y-3 text-navy-light/70 font-light w-full">
                    <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-50 pb-2">
                      <span className="font-medium text-navy mb-1 sm:mb-0">Lunes</span>
                      <span className="text-wine font-medium">Cerrado</span>
                    </li>
                    <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-gray-50 pb-2">
                      <span className="font-medium text-navy mb-1 sm:mb-0">Martes - Viernes</span>
                      <span>13:00 – 16:00 / 19:00 – 24:00</span>
                    </li>
                    <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center pb-2">
                      <span className="font-medium text-navy mb-1 sm:mb-0">Sábado - Domingo</span>
                      <span>13:00 – 16:00 / 19:30 – 24:00</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="font-serif text-xl font-medium text-navy mb-4">Servicios</h3>
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center text-navy-light/80">
                    <Check className="text-green-600 mr-2" size={20} />
                    <span>Comer allí</span>
                  </div>
                  <div className="flex items-center text-navy-light/80">
                    <Check className="text-green-600 mr-2" size={20} />
                    <span>Para llevar</span>
                  </div>
                  <div className="flex items-center text-navy-light/50">
                    <X className="text-red-500 mr-2" size={20} />
                    <span>No a domicilio</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[500px] rounded-2xl overflow-hidden shadow-lg border border-gray-100"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3126.836480112423!2d-0.1258419!3d38.5399482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6204c6af115235%3A0xd477ed11db089f70!2sLa%20Cartuja!5e0!3m2!1ses!2ses!4v1709483000000!5m2!1ses!2ses" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de ubicación La Cartuja"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
