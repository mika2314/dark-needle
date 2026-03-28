export default function PaymentMethods() {
  return (
    <section className="py-24 container mx-auto px-6">
      <div className="glass rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-md">
          <h2 className="text-4xl font-display uppercase mb-6">Métodos de Pago</h2>
          <p className="text-white/50 mb-8">
            Facilitamos tu compra con opciones rápidas y seguras. Aceptamos pagos digitales y efectivo.
          </p>
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-white/10 rounded-xl border border-white/20 flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-xs">Y</div>
              <span className="font-bold">Yape</span>
            </div>
            <div className="px-6 py-3 bg-white/10 rounded-xl border border-white/20 flex items-center gap-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center font-bold text-xs">E</div>
              <span className="font-bold">Efectivo</span>
            </div>
          </div>
        </div>
        
        <div className="relative w-full md:w-1/2 aspect-video rounded-2xl overflow-hidden border border-white/10">
          <img 
            src="https://picsum.photos/seed/payment/800/450" 
            alt="Payments" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-xs font-mono uppercase tracking-[0.3em] mb-2">Seguridad Garantizada</p>
              <p className="text-3xl font-display uppercase">Compra sin límites</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
