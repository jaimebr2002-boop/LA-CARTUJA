import { motion } from 'motion/react';

const menuData = [
  {
    id: 'entrantes',
    title: 'ENTRANTES Y MARISCOS',
    items: [
      { name: 'Zamburiñas extra', description: '(mín. 2 und)', price: '2,50€/und' },
      { name: 'Pulpo al horno', price: '14,90€' },
      { name: 'Fritura de Verdura', price: '8,50€' },
      { name: 'Calamares Fritos', price: '8,50€' },
      { name: 'Patatas Alioli', price: '8,50€' },
      { name: 'Patatas Bravas', price: '8,50€' },
      { name: 'Chopitos', price: '8,50€' },
      { name: 'Bienmesabe', description: '(Cazón en adobo)', price: '8,50€' },
      { name: 'Croquetas de Cocido', price: '8,50€' },
      { name: 'Croquetas de Gamba Roja', price: '8,50€' },
      { name: 'Queso Manchego', price: '8,75€' },
      { name: 'Sepia a la plancha', price: '10,90€' },
      { name: 'Ración de patatas', price: '4,50€' },
      { name: 'Jamón Serrano Reserva', price: '9,50€' },
      { name: 'Gambones al ajillo', price: '11,90€' },
      { name: 'Boquerones fritos', price: '8,50€' },
      { name: 'Tortitas de camarón', price: '7,50€' },
      { name: 'Mejillones al vapor', price: '9,50€' },
      { name: 'Mejillones a la marinera', price: '10,50€' },
      { name: 'Almejas a la marinera', price: '9,50€' },
      { name: 'Cartucho de caballitos', price: '11,50€' },
      { name: 'Gambas a la plancha', price: '17,95€' },
      { name: 'Cigalas a la plancha', price: '16,95€' },
      { name: 'Navajas a la plancha', price: '9,50€' },
      { name: 'Gambitas cocidas', price: '8,95€' },
      { name: 'Cigalas cocidas', price: '16,95€' },
      { name: 'Langostinos plancha o cocidos', price: '9,90€' },
      { name: 'Choco frito', price: '10,50€' },
      { name: 'Bacalao frito con salsa vizcaína', price: '12,90€' },
      { name: 'Berenjenas con miel de caña', price: '9,50€' },
      { name: 'Alcachofas fritas', price: '9,50€' },
    ]
  },
  {
    id: 'mariscadas',
    title: 'MARISCADAS',
    note: 'Mariscadas para compartir. Producto fresco según mercado.',
    items: [
      { name: 'Mariscada especial', description: '(2 pers)', price: '38,90€' },
      { name: 'Mariscada especial plancha', description: '(2 pers)', price: '41,50€' },
      { name: 'Mariscada plancha con Bogavante', description: '(2 pers)', price: '49,90€' },
      { name: 'Mariscada plancha con Langosta', description: '(2 pers)', price: '52,50€' },
      { name: 'Mariscada plancha Selecta', description: '(2 pers)', price: '69,90€' },
      { name: 'Mariscada plancha', description: '(1 pers)', price: '19,90€' },
      { name: 'Mariscada cocida', description: '(1 pers)', price: '19,90€' },
    ]
  },
  {
    id: 'paellas',
    title: 'NUESTRAS PAELLAS',
    note: 'Mínimo 2 raciones por mesa.',
    items: [
      { name: 'Paella de Marisco', price: '12,00€/pers' },
      { name: 'Paella Mixta', price: '12,00€/pers' },
      { name: 'Arroz Negro', price: '12,50€/pers' },
      { name: 'Arroz a Banda', price: '11,50€/pers' },
    ]
  },
  {
    id: 'arroces_caldosos',
    title: 'ARROCES CALDOSOS',
    note: 'Mínimo 2 raciones por mesa.',
    items: [
      { name: 'Arroz de Bogavante con Almejas', price: '13,00€/pers' },
      { name: 'Arroz de Raya y Almejas', price: '13,00€/pers' },
      { name: 'Arroz de Sepia y Carabineros', price: '15,00€/pers' },
      { name: 'Arroz con Bogavante', price: '15,00€/pers' },
      { name: 'Arroz con Langosta', price: '16,00€/pers' },
    ]
  },
  {
    id: 'pescados',
    title: 'PESCADOS',
    items: [
      { name: 'Lubina o Dorada nacional', description: '(500g aprox)', price: '15,90€' },
      { name: 'Fritura variada', price: '14,90€' },
      { name: '1/2 Fritura', price: '7,50€' },
      { name: 'Emperador', price: '11,90€' },
      { name: 'Merluza', price: '11,90€' },
      { name: 'Salmón', price: '11,90€' },
      { name: 'Parrillada pescado', description: '(2 pers)', price: '23,50€' },
      { name: 'Lenguado', price: '11,95€' },
    ]
  },
  {
    id: 'carnes',
    title: 'CARNES',
    items: [
      { name: 'Solomillo de ternera', price: '17,50€' },
      { name: 'Entrecot', price: '14,90€' },
      { name: 'Costillar', price: '11,50€' },
      { name: 'Secreto ibérico', price: '13,50€' },
      { name: 'Cachopo', price: '15,90€' },
      { name: 'Parrillada carne', description: '(2 pers)', price: '21,50€' },
    ]
  },
  {
    id: 'hamburguesas',
    title: 'HAMBURGUESAS',
    items: [
      { name: 'Black Angus', price: '8,50€' },
      { name: 'Pollo casera', price: '6,50€' },
      { name: 'Americana', price: '10,50€' },
    ]
  },
  {
    id: 'ensaladas',
    title: 'ENSALADAS',
    items: [
      { name: 'Mixta', price: '5,50€' },
      { name: 'La Cartuja', price: '9,90€' },
      { name: 'César', price: '9,50€' },
      { name: 'Gran Tradición', price: '9,50€' },
      { name: 'Ensaladilla de marisco', price: '8,50€' },
    ]
  },
  {
    id: 'vinos',
    title: 'VINOS DESTACADOS',
    items: [
      { name: 'Protos Roble', description: 'Tinto' },
      { name: 'Cune Crianza', description: 'Tinto' },
      { name: 'Ramón Bilbao', description: 'Tinto' },
      { name: 'Emilio Moro', description: 'Tinto' },
      { name: 'Marina', description: 'Blanco' },
      { name: 'Marina Alta', description: 'Blanco' },
      { name: 'Mar de Frades', description: 'Blanco' },
    ]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6">Nuestra Carta</h2>
          <div className="w-24 h-[1px] bg-wine mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-16 mb-16">
          {menuData.map((category, idx) => (
            <motion.div 
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="mb-4"
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-serif text-navy tracking-widest mb-2">{category.title}</h3>
                {category.note && (
                  <p className="text-sm text-navy-light/70 italic font-serif">{category.note}</p>
                )}
                <div className="w-full h-[1px] bg-navy/10 mt-4"></div>
              </div>
              
              <div className="space-y-4">
                {category.items.map((item, index) => (
                  <div key={index} className="flex items-baseline w-full">
                    <div className="text-navy">
                      <span className="font-medium">{item.name}</span>
                      {item.description && (
                        <span className="text-sm font-light italic text-navy-light/70 ml-1">
                          {item.description}
                        </span>
                      )}
                    </div>
                    {item.price && (
                      <>
                        <div className="flex-grow border-b border-dotted border-navy/30 mx-4 relative top-[-6px]"></div>
                        <div className="text-wine font-medium whitespace-nowrap">
                          {item.price}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
