import { motion } from "motion/react";
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20">
      {/* Background Text Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-10 select-none">
        <h2 className="text-[20vw] font-display uppercase leading-none text-stroke whitespace-nowrap">
          DARK NEEDLE DARK NEEDLE
        </h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-xs font-mono tracking-widest uppercase mb-6 border border-white/20">
            Estilo Urbano & Actitud
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display uppercase leading-[0.9] mb-8 tracking-tighter">
            Viste la <span className="text-brand-red">Oscuridad</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto font-light">
            La aguja que marca la diferencia. Streetwear premium diseñado para quienes no temen destacar.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#catalogo" 
              className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-wider overflow-hidden flex items-center justify-center gap-2 transition-all hover:pr-10"
            >
              Ver Catálogo
              <ShoppingBag size={20} />
              <ArrowRight className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all" size={20} />
            </a>
            <a 
              href="#contacto" 
              className="px-8 py-4 border border-white/30 hover:bg-white/10 font-bold uppercase tracking-wider transition-all"
            >
              Ubicación
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
