/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { Services } from "./components/Services";
import { WhyTrustUs } from "./components/WhyTrustUs";
import { Reviews } from "./components/Reviews";
import { HowItWorks } from "./components/HowItWorks";
import { ServiceAreas } from "./components/ServiceAreas";
import { About } from "./components/About";
import { Booking } from "./components/Booking";
import { Footer } from "./components/Footer";
import { StickyCTA } from "./components/StickyCTA";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-beige font-sans text-brand-dark selection:bg-brand-sage/30 selection:text-brand-green">
      <Navbar />
      
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyTrustUs />
        <Reviews />
        <HowItWorks />
        <ServiceAreas />
        <About />
        <Booking />
      </main>

      <Footer />
      <StickyCTA />
    </div>
  );
}

