import { motion } from "motion/react";
import { MapPin } from "lucide-react";

export function ServiceAreas() {
  const areas = [
    "Mayfair",
    "Marylebone",
    "Kensington",
    "Chelsea",
    "Notting Hill",
    "Fitzrovia",
    "Soho",
    "Covent Garden",
    "Belgravia",
    "Knightsbridge",
  ];

  return (
    <section className="py-24 bg-white border-t border-brand-cream">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl font-serif text-brand-green mb-6">Serving Pet Owners Across Central London</h2>
            <p className="text-brand-grey text-lg mb-8 leading-relaxed">
              We are proud to offer our premium pet care services throughout Central London and nearby boroughs. Our local expertise means we know the best parks, quietest walking routes, and nearest emergency vets.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {areas.map((area, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-beige border border-brand-cream text-brand-dark font-medium text-sm"
                >
                  <MapPin className="w-4 h-4 text-brand-sage" />
                  {area}
                </span>
              ))}
            </div>
            <p className="mt-8 text-brand-sage font-medium italic">
              Don't see your area? Contact us to inquire about availability.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 w-full"
          >
            <div className="rounded-3xl overflow-hidden shadow-xl border border-brand-cream bg-brand-beige h-[400px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79473.07689943534!2d-0.2054701!3d51.5072178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Central London Service Area Map"
                className="absolute inset-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
