import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-start overflow-hidden bg-black">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 opacity-60 scale-110 grayscale hover:grayscale-0 transition-all duration-1000"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2070")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-1" />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 lg:px-12 text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block text-xs uppercase tracking-[0.5em] mb-8 font-black text-white/50">
            Établi à Goma • RD Congo
          </span>
          <h1 className="text-[12vw] md:text-[8vw] font-black leading-[0.85] uppercase tracking-tighter mb-12">
            L'ULTIME <br /> 
            <span className="italic font-light opacity-80">REFUGE.</span>
          </h1>
          
          <div className="flex flex-col md:flex-row gap-12 items-start md:items-center">
            <p className="text-xl md:text-2xl text-white/60 max-w-xl font-light leading-snug">
              Une architecture brutale rencontrant le luxe absolu sur les rives du Lac Kivu. Redéfinissez vos standards.
            </p>
            <div className="h-px w-32 bg-white/20 hidden md:block" />
            <a
              href="#booking"
              className="group relative px-12 py-6 bg-white text-black text-xs font-black uppercase tracking-[0.3em] overflow-hidden transition-all hover:pr-16"
            >
              <span className="relative z-10">Réserver l'expérience</span>
              <div className="absolute top-0 right-0 bottom-0 w-0 bg-black group-hover:w-full transition-all duration-500 -z-0" />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:text-white transition-all">→</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Vertical Side Text */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 rotate-90 origin-right hidden lg:block">
        <span className="text-[10px] uppercase tracking-[1em] text-white/20 font-black whitespace-nowrap">
          EXPERIENCE THE NEW GOMA STANDARD
        </span>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
        <span className="text-[10px] uppercase tracking-widest font-black rotate-180 [writing-mode:vertical-lr]">Scroll</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
}
