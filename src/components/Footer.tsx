import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-white pt-32 pb-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          <div className="space-y-12">
            <h4 className="text-[10vw] font-black uppercase tracking-tighter leading-[0.8]">
              LJ<span className="italic font-light text-white/20">HOTEL</span>
            </h4>
            <div className="flex gap-12">
              <div className="space-y-4">
                <span className="block text-[10px] font-black uppercase tracking-widest text-white/30">Connect</span>
                <div className="flex gap-4">
                  <a href="#" className="hover:text-white/50 transition-colors"><Instagram size={20} strokeWidth={1} /></a>
                  <a href="#" className="hover:text-white/50 transition-colors"><Facebook size={20} strokeWidth={1} /></a>
                  <a href="#" className="hover:text-white/50 transition-colors"><Twitter size={20} strokeWidth={1} /></a>
                </div>
              </div>
              <div className="space-y-4">
                <span className="block text-[10px] font-black uppercase tracking-widest text-white/30">Contact</span>
                <p className="text-xs font-black uppercase tracking-widest">contact@ljhotel.com</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-8">
              <span className="block text-[10px] font-black uppercase tracking-widest text-white/30">Navigation</span>
              <ul className="space-y-4 text-3xl font-black uppercase tracking-tighter">
                <li><a href="#home" className="hover:italic transition-all">L'Hôtel</a></li>
                <li><a href="#rooms" className="hover:italic transition-all">Suites</a></li>
                <li><a href="#services" className="hover:italic transition-all">Expériences</a></li>
              </ul>
            </div>
            <div className="space-y-8">
              <span className="block text-[10px] font-black uppercase tracking-widest text-white/30">Localisation</span>
              <div className="space-y-4 text-xs font-black uppercase tracking-widest leading-loose">
                <div className="flex gap-3">
                  <MapPin size={16} className="text-white/30" />
                  <span>Q. Les Volcans, Av. du Lac<br />Goma, Nord-Kivu, RDC</span>
                </div>
                <div className="flex gap-3">
                  <Phone size={16} className="text-white/30" />
                  <span>+243 81 234 56 78</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">© 2026 LJHotel • All Rights Reserved</p>
          <div className="flex gap-12 text-[10px] font-black uppercase tracking-widest text-white/40">
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
