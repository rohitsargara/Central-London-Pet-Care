import { motion } from "motion/react";
import { Heart, Clock, Camera, CalendarCheck } from "lucide-react";

export function WhyTrustUs() {
  const reasons = [
    {
      icon: <Heart className="w-6 h-6 text-brand-gold" />,
      title: "Treated Like Family",
      description: "We provide genuine love and affection, ensuring your pet feels safe and cherished.",
    },
    {
      icon: <Clock className="w-6 h-6 text-brand-gold" />,
      title: "Consistent Carers",
      description: "Your pet builds a bond with a familiar face they know and trust.",
    },
    {
      icon: <Camera className="w-6 h-6 text-brand-gold" />,
      title: "Regular Updates",
      description: "Receive photos and detailed reports after every single visit or walk.",
    },
    {
      icon: <CalendarCheck className="w-6 h-6 text-brand-gold" />,
      title: "Flexible Scheduling",
      description: "Life in London is busy. We adapt to your changing schedule seamlessly.",
    },
  ];

  return (
    <section className="py-24 bg-brand-green text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="paw" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M35 35c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10zm30 0c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10zm-15 30c-11 0-20-9-20-20s9-20 20-20 20 9 20 20-9 20-20 20z" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#paw)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-serif mb-6">Why Pet Owners Trust Us</h2>
            <p className="text-brand-cream/80 text-lg mb-10 leading-relaxed max-w-lg">
              We understand the anxiety of leaving your pets behind. That's why we've built a service focused entirely on safety, love, and consistency.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((reason, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-full bg-brand-green-light flex items-center justify-center border border-brand-sage/30">
                    {reason.icon}
                  </div>
                  <h3 className="text-xl font-serif">{reason.title}</h3>
                  <p className="text-brand-cream/70 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-green-light relative">
              <img
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=2574&auto=format&fit=crop"
                alt="Happy dog with carer"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-brand-cream">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-sage/20 flex items-center justify-center">
                    <Camera className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-brand-dark font-medium font-serif">Daily Photo Updates</p>
                    <p className="text-brand-grey text-sm">See their happy faces while you work</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
