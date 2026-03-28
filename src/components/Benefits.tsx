import { ShieldCheck, Truck, CreditCard } from "lucide-react";

const BENEFITS = [
  {
    title: "Calidad Premium",
    description: "Materiales seleccionados para durar y mantener el estilo en cualquier situación.",
    icon: ShieldCheck
  },
  {
    title: "Envíos Rápidos",
    description: "Llegamos a todo el país con los mejores tiempos de entrega del mercado.",
    icon: Truck
  },
  {
    title: "Pagos Seguros",
    description: "Aceptamos múltiples métodos de pago para tu comodidad y seguridad.",
    icon: CreditCard
  }
];

export default function Benefits() {
  return (
    <section className="py-24 bg-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display uppercase mb-4">¿Por qué Dark Needle?</h2>
          <div className="w-24 h-1 bg-brand-red mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {BENEFITS.map((benefit, i) => (
            <div key={i} className="text-center group">
              <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-brand-red group-hover:border-brand-red transition-all duration-500">
                <benefit.icon size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{benefit.title}</h3>
              <p className="text-white/50 leading-relaxed max-w-xs mx-auto">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
