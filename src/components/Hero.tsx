import { motion } from "motion/react";
import { Star, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop"
          alt="Dog walker in London park"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-beige/95 via-brand-beige/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cream/80 backdrop-blur-sm border border-brand-sage/20 mb-6">
              <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
              <span className="text-sm font-medium text-brand-green">Highly rated by local pet owners</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-serif text-brand-green leading-tight mb-6">
              Trusted Pet Care in the <span className="italic text-brand-sage">Heart of London</span>
            </h1>
            
            <p className="text-lg text-brand-grey mb-8 max-w-xl leading-relaxed">
              Reliable, loving care for your pets while you're away. We provide professional dog walking, pet sitting, and overnight care across Central London.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#booking"
                className="bg-brand-green text-white px-8 py-4 rounded-full text-center font-medium hover:bg-brand-green-light transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Book a Visit
              </a>
              <a
                href="#contact"
                className="bg-white text-brand-green px-8 py-4 rounded-full text-center font-medium hover:bg-brand-cream transition-all shadow-sm border border-brand-cream"
              >
                Get a Free Consultation
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-brand-grey font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-sage" />
                <span>Fully Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-sage" />
                <span>Vetted Carers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
