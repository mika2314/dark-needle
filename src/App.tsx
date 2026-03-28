import Hero from "./components/Hero";
import BrandCarousel from "./components/BrandCarousel";
import Catalog from "./components/Catalog";
import Benefits from "./components/Benefits";
import PaymentMethods from "./components/PaymentMethods";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation - Simple Overlay */}
      <nav className="fixed top-0 left-0 w-full z-50 py-6 px-10 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <span className="text-2xl font-display uppercase tracking-tighter">Dark Needle</span>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-brand-red transition-colors">Inicio</a>
          <a href="#catalogo" className="hover:text-brand-red transition-colors">Catálogo</a>
          <a href="#contacto" className="hover:text-brand-red transition-colors">Contacto</a>
        </div>
      </nav>

      <main>
        <Hero />
        <BrandCarousel />
        <Catalog />
        <Benefits />
        <PaymentMethods />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
