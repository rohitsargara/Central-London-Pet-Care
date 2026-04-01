import { motion } from "motion/react";
import { Star } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      name: "Eleanor T.",
      pet: "Owner of Barnaby (Golden Retriever)",
      quote: "Our dog absolutely loves their walks – we get updates every time! The peace of mind is invaluable when I'm stuck in back-to-back meetings.",
      rating: 5,
    },
    {
      name: "James M.",
      pet: "Owner of Luna (British Shorthair)",
      quote: "The overnight care was exceptional. Luna is usually very anxious, but she was completely relaxed when we returned. Highly professional.",
      rating: 5,
    },
    {
      name: "Sarah & Tom W.",
      pet: "Owners of Max & Bella (Dachshunds)",
      quote: "Reliable, communicative, and genuinely caring. They don't just walk our dogs; they truly care for them like family.",
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-brand-green mb-4">Loved by London's Pets</h2>
          <p className="text-brand-grey text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what pet parents across Central London have to say about our care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-brand-beige p-8 rounded-2xl shadow-sm border border-brand-cream relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-brand-gold fill-brand-gold" />
                ))}
              </div>
              <p className="text-brand-dark text-lg italic mb-8 leading-relaxed">
                "{review.quote}"
              </p>
              <div className="mt-auto">
                <p className="font-serif font-semibold text-brand-green text-lg">{review.name}</p>
                <p className="text-brand-sage text-sm">{review.pet}</p>
              </div>
              
              {/* Decorative quote mark */}
              <div className="absolute top-6 right-8 text-6xl font-serif text-brand-gold/10 leading-none">
                "
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
