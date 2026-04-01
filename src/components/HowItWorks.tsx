import { motion } from "motion/react";
import { ClipboardList, Users, Coffee } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <ClipboardList className="w-10 h-10 text-brand-green" />,
      title: "1. Book Consultation",
      description: "Reach out to schedule a free, no-obligation meet & greet.",
    },
    {
      icon: <Users className="w-10 h-10 text-brand-green" />,
      title: "2. Meet Your Carer",
      description: "We introduce you and your pet to their dedicated, vetted carer.",
    },
    {
      icon: <Coffee className="w-10 h-10 text-brand-green" />,
      title: "3. Relax & Enjoy",
      description: "Go about your day knowing your pet is in safe, loving hands.",
    },
  ];

  return (
    <section className="py-24 bg-brand-beige relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-brand-green mb-4">Simple, Stress-Free Process</h2>
          <p className="text-brand-grey text-lg max-w-2xl mx-auto">
            We've made it incredibly easy to get started with Central London Pet Care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-brand-cream -z-10 transform -translate-y-1/2"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="flex flex-col items-center text-center bg-white p-8 rounded-3xl shadow-sm border border-brand-cream relative z-10"
            >
              <div className="w-20 h-20 bg-brand-beige rounded-full flex items-center justify-center mb-6 shadow-inner border border-brand-cream">
                {step.icon}
              </div>
              <h3 className="text-2xl font-serif text-brand-dark mb-4">{step.title}</h3>
              <p className="text-brand-grey leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
