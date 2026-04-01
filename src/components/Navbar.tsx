import { motion } from "motion/react";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-brand-beige/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-semibold text-brand-green">
            Central London<br/><span className="text-sm font-sans tracking-widest uppercase text-brand-sage">Pet Care</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-brand-dark hover:text-brand-green transition-colors text-sm font-medium">Services</a>
          <a href="#about" className="text-brand-dark hover:text-brand-green transition-colors text-sm font-medium">About</a>
          <a href="#reviews" className="text-brand-dark hover:text-brand-green transition-colors text-sm font-medium">Reviews</a>
          <div className="flex items-center gap-4 ml-4">
            <a href="tel:+442071234567" className="flex items-center gap-2 text-brand-green hover:text-brand-green-light transition-colors text-sm font-medium">
              <Phone className="w-4 h-4" />
              020 7123 4567
            </a>
            <a
              href="#booking"
              className="bg-brand-green text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-brand-green-light transition-colors flex items-center gap-2 shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              Book Now
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-brand-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden absolute top-full left-0 right-0 bg-brand-beige shadow-lg border-t border-brand-cream"
        >
          <div className="flex flex-col p-6 gap-4">
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-brand-dark font-medium py-2 border-b border-brand-cream">Services</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-brand-dark font-medium py-2 border-b border-brand-cream">About</a>
            <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="text-brand-dark font-medium py-2 border-b border-brand-cream">Reviews</a>
            <a href="tel:+442071234567" className="flex items-center gap-2 text-brand-green font-medium py-2">
              <Phone className="w-4 h-4" />
              020 7123 4567
            </a>
            <a
              href="#booking"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-brand-green text-white px-6 py-3 rounded-full text-center font-medium mt-2 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book a Visit
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
