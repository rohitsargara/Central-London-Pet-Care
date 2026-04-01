import { motion } from "motion/react";
import { Clock, Calendar, CheckCircle } from "lucide-react";

export function Booking() {
  return (
    <section id="booking" className="py-24 bg-brand-beige relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-5/12"
          >
            <h2 className="text-4xl lg:text-5xl font-serif text-brand-green mb-6">Book Trusted Pet Care Now</h2>
            <p className="text-brand-grey text-lg mb-8 leading-relaxed">
              Ready to give your pet the premium care they deserve? Fill out the form, and we'll be in touch within 2 hours to arrange your free consultation.
            </p>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-cream mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center">
                  <Clock className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <p className="font-serif text-brand-dark font-medium">Limited Slots Available</p>
                  <p className="text-sm text-brand-grey">Book early to secure your preferred times.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <p className="font-serif text-brand-dark font-medium">Free Meet & Greet</p>
                  <p className="text-sm text-brand-grey">No commitment required for initial chat.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-7/12"
          >
            <form className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-brand-cream" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brand-dark mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-brand-dark mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="petType" className="block text-sm font-medium text-brand-dark mb-2">Pet Type</label>
                  <select
                    id="petType"
                    className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-colors appearance-none"
                  >
                    <option value="">Select pet type</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="small">Small Animal</option>
                    <option value="multiple">Multiple Pets</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-brand-dark mb-2">Service Needed</label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-colors appearance-none"
                  >
                    <option value="">Select service</option>
                    <option value="walking">Dog Walking</option>
                    <option value="sitting">Pet Sitting</option>
                    <option value="overnight">Overnight Care</option>
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="date" className="block text-sm font-medium text-brand-dark mb-2">Preferred Start Date</label>
                <div className="relative">
                  <input
                    type="date"
                    id="date"
                    className="w-full px-4 py-3 rounded-xl border border-brand-cream bg-brand-beige focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-colors"
                  />
                  <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-brand-grey pointer-events-none" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-green text-white py-4 rounded-xl font-medium hover:bg-brand-green-light transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                Request Free Consultation
              </button>
              <p className="text-center text-xs text-brand-grey mt-4">
                By submitting this form, you agree to our privacy policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
