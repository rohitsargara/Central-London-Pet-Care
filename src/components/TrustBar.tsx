import { Shield, CheckCircle, MapPin, Star } from "lucide-react";

export function TrustBar() {
  const badges = [
    {
      icon: <Shield className="w-6 h-6 text-brand-gold" />,
      title: "Fully Insured",
      description: "Comprehensive coverage",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-brand-gold" />,
      title: "Background Checked",
      description: "Vetted & trained carers",
    },
    {
      icon: <MapPin className="w-6 h-6 text-brand-gold" />,
      title: "Local Experts",
      description: "Central London based",
    },
    {
      icon: <Star className="w-6 h-6 text-brand-gold fill-brand-gold" />,
      title: "5-Star Satisfaction",
      description: "Highly rated by owners",
    },
  ];

  return (
    <section className="bg-brand-green py-12 relative z-20 -mt-8 mx-4 lg:mx-auto max-w-7xl rounded-2xl shadow-xl overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-brand-green-light/50">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center px-4 first:pl-0 last:pr-0"
            >
              <div className="mb-3 p-3 bg-brand-green-light rounded-full">
                {badge.icon}
              </div>
              <h3 className="text-white font-serif font-medium text-lg mb-1">
                {badge.title}
              </h3>
              <p className="text-brand-cream/80 text-sm">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
