import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Filter } from "lucide-react";
import { Product } from "../types";

const PRODUCTS: Product[] = [
  { id: "1", name: "Oversize Dark Needle", brand: "Dark Needle", price: 89.90, category: "Polos", image: "https://picsum.photos/seed/dn1/600/800" },
  { id: "2", name: "Jordan Retro 4 Black", brand: "Jordan", price: 450.00, category: "Zapatillas", image: "https://picsum.photos/seed/j4/600/800" },
  { id: "3", name: "Hoodie Street Soul", brand: "Dark Needle", price: 120.00, category: "Poleras", image: "https://picsum.photos/seed/dn2/600/800" },
  { id: "4", name: "Nike Dunk Low Panda", brand: "Nike", price: 380.00, category: "Zapatillas", image: "https://picsum.photos/seed/nk1/600/800" },
  { id: "5", name: "Gorra Snapback DN", brand: "Dark Needle", price: 45.00, category: "Accesorios", image: "https://picsum.photos/seed/dn3/600/800" },
  { id: "6", name: "Adidas Forum Mid", brand: "Adidas", price: 320.00, category: "Zapatillas", image: "https://picsum.photos/seed/ad1/600/800" },
];

const BRANDS = ["Todos", "Dark Needle", "Nike", "Jordan", "Adidas"];

export default function Catalog() {
  const [filter, setFilter] = useState("Todos");

  const filteredProducts = filter === "Todos" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.brand === filter);

  const handleWhatsApp = (product: Product) => {
    const message = `Hola Dark Needle! Estoy interesado en el producto: ${product.name} (${product.brand}) - S/ ${product.price.toFixed(2)}`;
    window.open(`https://wa.me/51900000000?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="catalogo" className="py-24 container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-display uppercase mb-4">Catálogo</h2>
          <p className="text-white/50 max-w-md">Explora nuestra selección exclusiva de prendas y calzado urbano.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {BRANDS.map(b => (
            <button
              key={b}
              onClick={() => setFilter(b)}
              className={`px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all border ${
                filter === b ? "bg-white text-black border-white" : "border-white/20 hover:border-white/50"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={product.id}
              className="group glass p-4 rounded-2xl"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl mb-6">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-red text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                    {product.brand}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                  <p className="text-white/40 text-sm">{product.category}</p>
                </div>
                <p className="text-xl font-mono font-bold text-brand-red">S/ {product.price.toFixed(2)}</p>
              </div>

              <button 
                onClick={() => handleWhatsApp(product)}
                className="w-full py-3 bg-white/5 hover:bg-brand-red text-white font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 border border-white/10 hover:border-brand-red"
              >
                <MessageCircle size={18} />
                Pedir por WhatsApp
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
