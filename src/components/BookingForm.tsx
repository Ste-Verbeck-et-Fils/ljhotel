import { useState, type FormEvent } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    checkIn: "",
    checkOut: "",
    roomType: "Deluxe",
    guests: 1,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await addDoc(collection(db, "bookings"), {
        ...formData,
        createdAt: serverTimestamp(),
        status: "pending",
      });
      setStatus("success");
      setFormData({
        fullName: "",
        email: "",
        checkIn: "",
        checkOut: "",
        roomType: "Deluxe",
        guests: 1,
      });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="booking" className="py-32 bg-white text-black">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <span className="text-xs uppercase tracking-[0.5em] font-black text-black/30 mb-6 block">03 / Réservation</span>
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-12">
              REJOIGNEZ <br /> <span className="italic font-light">L'ELITE.</span>
            </h2>
            <div className="space-y-8 max-w-sm">
              <p className="text-xl text-black/50 font-light leading-snug">
                Le LJHotel est une expérience réservée à ceux qui exigent l'excellence. Votre séjour commence ici.
              </p>
              <div className="h-px w-full bg-black/10" />
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-black/40">Goma HQ</span>
                <span className="text-xs font-black">+243 81 234 56 78</span>
              </div>
            </div>
          </div>

          <div className="bg-black text-white p-12 md:p-16">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <CheckCircle2 className="h-16 w-16 mx-auto mb-8 text-white" strokeWidth={1} />
                  <h4 className="text-4xl font-black uppercase tracking-tighter mb-4">Reçu.</h4>
                  <p className="text-white/50 font-light">Notre concierge vous contactera sous peu.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="space-y-8">
                    <div className="relative">
                      <input
                        required
                        type="text"
                        placeholder="NOM COMPLET"
                        className="w-full bg-transparent border-b border-white/20 py-4 text-xs font-black uppercase tracking-[0.2em] outline-none focus:border-white transition-colors"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      />
                    </div>
                    <div className="relative">
                      <input
                        required
                        type="email"
                        placeholder="EMAIL"
                        className="w-full bg-transparent border-b border-white/20 py-4 text-xs font-black uppercase tracking-[0.2em] outline-none focus:border-white transition-colors"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-white/30 tracking-widest uppercase">Check In</label>
                        <input
                          required
                          type="date"
                          className="w-full bg-transparent border-b border-white/20 py-2 text-xs font-black outline-none focus:border-white transition-colors inverted-calendar"
                          value={formData.checkIn}
                          onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-white/30 tracking-widest uppercase">Check Out</label>
                        <input
                          required
                          type="date"
                          className="w-full bg-transparent border-b border-white/20 py-2 text-xs font-black outline-none focus:border-white transition-colors inverted-calendar"
                          value={formData.checkOut}
                          onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    disabled={status === "loading"}
                    type="submit"
                    className="group w-full flex justify-between items-center py-8 border-t border-white/20 hover:border-white transition-all overflow-hidden"
                  >
                    <span className="text-2xl font-black uppercase tracking-tighter group-hover:italic transition-all">
                      {status === "loading" ? "Traitement..." : "Valider la demande"}
                    </span>
                    {status === "loading" ? (
                      <Loader2 className="h-8 w-8 animate-spin" />
                    ) : (
                      <ArrowRight className="h-8 w-8 group-hover:translate-x-2 transition-transform" />
                    )}
                  </button>
                  
                  {status === "error" && (
                    <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center">Échec de la connexion.</p>
                  )}
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
