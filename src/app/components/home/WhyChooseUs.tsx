import { Shield, Award, Truck, HeadphonesIcon, Clock, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Premium Quality',
    description: 'Rigorous quality checks ensure every slab and tile looks premium in real homes'
  },
  {
    icon: Award,
    title: 'Quality Assured',
    description: 'Trusted quality benchmarks for durability, polish, and finish consistency'
  },
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    description: 'Reliable logistics network delivering safely across cities and towns in India'
  },
  {
    icon: HeadphonesIcon,
    title: 'Easy Support',
    description: 'Friendly support team to help with sizing, finish selection, and order updates'
  },
  {
    icon: Clock,
    title: 'On-Time Dispatch',
    description: 'Fast dispatch schedules with clear tracking updates'
  },
  {
    icon: CheckCircle,
    title: 'Competitive Pricing',
    description: 'Fair retail pricing with transparent quotations and no hidden charges'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for modern Indian homeowners who want style, quality, and easy ordering
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-lg border border-border hover:border-accent hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
