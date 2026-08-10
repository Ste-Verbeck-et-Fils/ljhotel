import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  
  const navBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(10, 10, 10, 0.8)"]
  );
  
  const textColor = useTransform(
    scrollY,
    [0, 100],
    ["rgb(255, 255, 255)", "rgb(255, 255, 255)"]
  );

  const navLinks = [
    { name: "Collection", href: "#rooms" },
    { name: "L'Expérience", href: "#services" },
    { name: "Histoire", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav 
      style={{ backgroundColor: navBg }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-sm"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between h-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <span className="text-3xl font-black tracking-tighter text-white uppercase italic">
              LJ<span className="not-italic font-light">Hotel</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors font-bold"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking"
              className="border border-white/20 bg-white text-black px-8 py-3 text-xs uppercase tracking-widest hover:bg-transparent hover:text-white transition-all font-black"
            >
              Réserver
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white"
            >
              {isOpen ? <X size={32} strokeWidth={1} /> : <Menu size={32} strokeWidth={1} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: "100%" }}
        className="fixed inset-0 bg-black z-40 md:hidden flex flex-col justify-center items-center gap-12"
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="text-4xl font-black uppercase tracking-tighter text-white hover:italic transition-all"
          >
            {link.name}
          </a>
        ))}
        <a
          href="#booking"
          onClick={() => setIsOpen(false)}
          className="mt-8 px-12 py-5 bg-white text-black text-xl font-black uppercase tracking-widest"
        >
          Réserver
        </a>
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 text-white"
        >
          <X size={40} strokeWidth={1} />
        </button>
      </motion.div>
    </motion.nav>
  );
}
