import { motion } from "motion/react";
import { Dog, Home, Moon, Cat } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: <Dog className="w-8 h-8 text-brand-green" />,
      title: "Dog Walking",
      description: "Daily walks, group or solo options tailored to your dog's energy levels.",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2669&auto=format&fit=crop",
    },
    {
      icon: <Home className="w-8 h-8 text-brand-green" />,
      title: "Pet Sitting",
      description: "Home visits for feeding, cleaning, and playtime in their familiar environment.",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2643&auto=format&fit=crop",
    },
    {
      icon: <Moon className="w-8 h-8 text-brand-green" />,
      title: "Overnight Care",
      description: "Stay-in pet sitting providing full peace of mind while you travel.",
      image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=2660&auto=format&fit=crop",
    },
    {
      icon: <Cat className="w-8 h-8 text-brand-green" />,
      title: "Cat & Small Animal Care",
      description: "Specialized attention and calm, safe handling for your smaller companions.",
      image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2670&auto=format&fit=crop",
    },
  ];

  return (
    <section id="services" className="py-24 bg-brand-beige">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif text-brand-green mb-4">Our Premium Services</h2>
          <p className="text-brand-grey text-lg">
            Tailored care plans designed to keep your pets happy, healthy, and safe in the comfort of their own neighborhood.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-cream"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-green/10 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="p-8">
                <div className="mb-4 p-3 bg-brand-cream inline-block rounded-xl group-hover:bg-brand-sage/20 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif text-brand-dark mb-3">{service.title}</h3>
                <p className="text-brand-grey text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <a
                  href="#booking"
                  className="inline-flex items-center text-brand-green font-medium text-sm hover:text-brand-sage transition-colors group-hover:translate-x-1 duration-300"
                >
                  Learn More <span className="ml-1">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
