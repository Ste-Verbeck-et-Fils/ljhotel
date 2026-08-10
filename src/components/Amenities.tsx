import { motion } from "motion/react";
import { Wifi, Waves, Utensils, Coffee, Car, ShieldCheck } from "lucide-react";

const amenities = [
  { icon: Wifi, name: "Connectivity", desc: "Ultra-high speed fiber optics." },
  { icon: Waves, name: "Infinite Kivu", desc: "Edge pool overlooking the rift." },
  { icon: Utensils, name: "Brutal Taste", desc: "Fine dining, minimal plating." },
  { icon: Coffee, name: "Origin Brew", desc: "Kivu's finest micro-lots." },
  { icon: Car, name: "Swift Transfer", desc: "Secure obsidian-fleet shuttle." },
  { icon: ShieldCheck, name: "Absolute Privacy", desc: "Discreet high-level security." },
];

export default function Amenities() {
  return (
    <section id="services" className="py-32 bg-black text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div>
              <span className="text-xs uppercase tracking-[0.5em] font-black text-white/30 mb-6 block">02 / Les Services</span>
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
                DÉTAILS <br /> <span className="italic font-light text-white/50">PURISTES.</span>
              </h2>
            </div>
            <p className="text-2xl text-white/40 font-light leading-tight max-w-md">
              Nous avons éliminé le superflu pour ne garder que la perfection. Chaque service est une extension de notre philosophie minimaliste.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
            {amenities.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="space-y-6 group"
              >
                <div className="w-12 h-px bg-white/20 group-hover:w-full transition-all duration-700" />
                <div className="flex items-center gap-4">
                  <item.icon className="h-5 w-5 text-white/50 group-hover:text-white transition-colors" strokeWidth={1} />
                  <h4 className="text-xs font-black uppercase tracking-widest">{item.name}</h4>
                </div>
                <p className="text-sm text-white/30 font-light group-hover:text-white/60 transition-colors">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
