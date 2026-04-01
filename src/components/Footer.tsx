import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <span className="font-serif text-2xl font-semibold text-white">
                Central London<br/><span className="text-sm font-sans tracking-widest uppercase text-brand-sage">Pet Care</span>
              </span>
            </a>
            <p className="text-brand-cream/70 text-sm leading-relaxed mb-6">
              Premium, trusted pet care services in Central London. Fully insured, vetted, and dedicated to your pet's happiness.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-sage transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-sage transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-sage transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-brand-gold">Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-brand-cream/70 hover:text-white transition-colors text-sm">Dog Walking</a></li>
              <li><a href="#services" className="text-brand-cream/70 hover:text-white transition-colors text-sm">Pet Sitting</a></li>
              <li><a href="#services" className="text-brand-cream/70 hover:text-white transition-colors text-sm">Overnight Care</a></li>
              <li><a href="#services" className="text-brand-cream/70 hover:text-white transition-colors text-sm">Cat Care</a></li>
              <li><a href="#services" className="text-brand-cream/70 hover:text-white transition-colors text-sm">Small Animal Care</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-brand-gold">Company</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-brand-cream/70 hover:text-white transition-colors text-sm">About Us</a></li>
              <li><a href="#reviews" className="text-brand-cream/70 hover:text-white transition-colors text-sm">Testimonials</a></li>
              <li><a href="#how-it-works" className="text-brand-cream/70 hover:text-white transition-colors text-sm">How It Works</a></li>
              <li><a href="#booking" className="text-brand-cream/70 hover:text-white transition-colors text-sm">Book a Visit</a></li>
              <li><a href="#" className="text-brand-cream/70 hover:text-white transition-colors text-sm">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-brand-gold">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-sage shrink-0 mt-0.5" />
                <span className="text-brand-cream/70 text-sm leading-relaxed">
                  Serving Central London<br/>Mayfair, Kensington, Chelsea & more
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-sage shrink-0" />
                <a href="tel:+442071234567" className="text-brand-cream/70 hover:text-white transition-colors text-sm">
                  020 7123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-sage shrink-0" />
                <a href="mailto:hello@centrallondonpetcare.co.uk" className="text-brand-cream/70 hover:text-white transition-colors text-sm">
                  hello@centrallondonpetcare.co.uk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-cream/50 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Central London Pet Care. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-brand-cream/50 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-brand-cream/50 hover:text-white transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
