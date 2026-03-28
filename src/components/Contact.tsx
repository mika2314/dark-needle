import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-6xl font-display uppercase mb-8">Visítanos</h2>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10">
                <MapPin className="text-brand-red" />
              </div>
              <div>
                <h4 className="text-lg font-bold uppercase mb-1">Dirección</h4>
                <p className="text-white/50">Av. Principal 123, Centro Comercial El Sol, Tienda 45. Lima, Perú.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10">
                <Clock className="text-brand-red" />
              </div>
              <div>
                <h4 className="text-lg font-bold uppercase mb-1">Horarios</h4>
                <p className="text-white/50">Lunes a Sábado: 10:00 AM - 8:00 PM</p>
                <p className="text-white/50">Domingos: 11:00 AM - 6:00 PM</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10">
                <Phone className="text-brand-red" />
              </div>
              <div>
                <h4 className="text-lg font-bold uppercase mb-1">Contacto</h4>
                <p className="text-white/50">+51 900 000 000</p>
                <p className="text-white/50">info@darkneedle.com</p>
              </div>
            </div>
          </div>

          <a 
            href="https://wa.me/51900000000" 
            target="_blank"
            className="mt-12 inline-flex items-center gap-3 px-10 py-5 bg-green-600 hover:bg-green-700 text-white font-bold uppercase tracking-widest rounded-full transition-all shadow-lg shadow-green-600/20"
          >
            <MessageCircle size={24} />
            Escríbenos ahora
          </a>
        </div>

        <div className="h-[400px] lg:h-auto rounded-3xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.666666666666!2d-77.0333333!3d-12.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDAzJzAwLjAiUyA3N8KwMDInMDAuMCJX!5e0!3m2!1sen!2spe!4v1616161616161!5m2!1sen!2spe" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
