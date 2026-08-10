/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rooms from "./components/Rooms";
import Amenities from "./components/Amenities";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-black selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Editorial Section */}
        <section id="about" className="py-48 overflow-hidden bg-white">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 space-y-12">
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-black/30">00 / Le Manifeste</span>
                <h2 className="text-5xl font-black uppercase tracking-tighter leading-[0.9]">
                  L'AUDACE DU <br /> <span className="italic font-light">VIDE.</span>
                </h2>
                <div className="h-px w-24 bg-black" />
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-24">
                <div className="space-y-8">
                  <p className="text-3xl font-light leading-tight italic text-black/80">
                    "Au LJHotel, nous croyons que le luxe n'est pas une question d'accumulation, mais de sélection."
                  </p>
                  <p className="text-black/50 text-lg font-light leading-relaxed">
                    Situé au point de rupture entre la puissance géologique de Goma et la sérénité du Lac Kivu, notre hôtel est un monolithe de confort. Nous avons conçu chaque centimètre pour offrir une expérience sensorielle pure, loin du bruit du monde.
                  </p>
                </div>

                <div className="relative pt-12">
                  <motion.div
                    initial={{ opacity: 0, scale: 1.1 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5 }}
                    className="aspect-[3/4] grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2070" 
                      alt="Modern Lobby" 
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute -top-12 -left-12 text-[15vw] font-black text-black/[0.03] pointer-events-none select-none">
                    BRUT
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Rooms />
        
        {/* Full Width Impact Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black">
            <img 
              src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=2070" 
              alt="Goma landscape" 
              className="w-full h-full object-cover opacity-30 grayscale"
            />
          </div>
          <div className="relative z-10 text-center space-y-12 px-6">
            <h2 className="text-[8vw] font-black uppercase tracking-tighter text-white leading-none">
              GOMA <br /> <span className="italic font-light text-white/40">REVISITÉ.</span>
            </h2>
            <div className="h-px w-64 bg-white/20 mx-auto" />
            <p className="text-white/60 text-xl font-light tracking-widest uppercase">The Rift Valley Experience</p>
          </div>
        </section>

        <Amenities />
        <BookingForm />
      </main>
      
      <Footer />
    </div>
  );
}
