import { motion } from "motion/react";

const rooms = [
  {
    id: "01",
    name: "L'Executive Suite",
    description: "Un espace brut, des matériaux nobles. La définition même du luxe contemporain.",
    price: 320,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "02",
    name: "La Lake View",
    description: "Le Lac Kivu s'invite dans votre chambre à travers des baies vitrées monumentales.",
    price: 180,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=2070",
  },
  {
    id: "03",
    name: "L'Urban Studio",
    description: "Énergie urbaine et design minimaliste pour le voyageur moderne.",
    price: 120,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=2070",
  },
];

export default function Rooms() {
  return (
    <section id="rooms" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.5em] font-black text-black/30 mb-6 block">01 / La Collection</span>
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
              ESPACES <br /> <span className="italic font-light">D'EXCEPTION.</span>
            </h2>
          </div>
          <p className="text-xl text-black/50 max-w-sm font-light leading-snug">
            Chaque suite est une pièce de design unique, conçue pour stimuler vos sens et apaiser votre esprit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/10">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white group cursor-pointer relative overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img
                  src={room.image}
                  alt={room.name}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-1000"
                />
              </div>
              <div className="p-8 space-y-6">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black/30">{room.id}</span>
                  <span className="text-sm font-black italic">${room.price}</span>
                </div>
                <h4 className="text-4xl font-black uppercase tracking-tighter group-hover:italic transition-all">
                  {room.name}
                </h4>
                <p className="text-black/50 text-sm font-light leading-relaxed pr-8">
                  {room.description}
                </p>
                <div className="pt-4 overflow-hidden h-6">
                  <span className="block text-[10px] font-black uppercase tracking-[0.5em] group-hover:-translate-y-full transition-transform duration-500">
                    Découvrir la suite
                  </span>
                  <span className="block text-[10px] font-black uppercase tracking-[0.5em] text-black/40 transition-transform duration-500 translate-y-0 group-hover:-translate-y-full">
                    S'immerger →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
