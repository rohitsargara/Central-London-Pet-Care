import { motion } from "motion/react";
import { HeartHandshake } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-brand-cream relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative z-10">
              <img
                src="https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?q=80&w=2574&auto=format&fit=crop"
                alt="Founder with a dog"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-green-light rounded-full -z-0 opacity-20 blur-2xl"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-brand-sage/20 mb-6 shadow-sm">
              <HeartHandshake className="w-4 h-4 text-brand-green" />
              <span className="text-sm font-medium text-brand-green">Our Story</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-serif text-brand-green mb-6">A Passion for Animals, A Commitment to Care</h2>
            
            <div className="space-y-6 text-brand-grey text-lg leading-relaxed">
              <p>
                Central London Pet Care was founded on a simple belief: our pets are family, and they deserve the highest standard of care when we can't be there.
              </p>
              <p>
                As lifelong animal lovers and experienced pet professionals, we saw a need for a truly reliable, premium pet care service in the heart of the city. A service that busy professionals could trust implicitly.
              </p>
              <p>
                Today, we are proud to be one of London's most trusted pet care providers, offering personalized, loving attention to every animal we meet.
              </p>
            </div>

            <div className="mt-10">
              <p className="font-serif text-2xl text-brand-dark italic mb-2">"We treat every pet as if they were our own."</p>
              <p className="text-brand-sage font-medium">— The Central London Pet Care Team</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
