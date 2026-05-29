import { Factory, Truck, Home, CheckCircle, Wrench, HeadphonesIcon } from 'lucide-react';
import { Link } from 'react-router';

const services = [
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'State-of-the-art processing facilities with advanced Italian and German machinery for precision cutting, polishing, and finishing.',
    features: [
      'CNC cutting and shaping',
      'Multiple finish options',
      'Custom dimensions',
      'Quality control at each stage'
    ]
  },
  {
    icon: Home,
    title: 'Home Delivery Support',
    description: 'End-to-end retail support for selecting, ordering, and delivering stone products across India.',
    features: [
      'City-wise delivery planning',
      'Order updates via WhatsApp',
      'Safe packaging for retail orders',
      'Assisted unloading guidance'
    ]
  },
  {
    icon: Wrench,
    title: 'Custom Orders',
    description: 'Tailored solutions for unique project requirements, from custom cuts to special finishes and treatments.',
    features: [
      'Custom dimensions and shapes',
      'Special finishes',
      'Engraving and etching',
      'Color matching'
    ]
  },
  {
    icon: Truck,
    title: 'Logistics & Shipping',
    description: 'Reliable logistics network ensuring safe and timely delivery of your natural stone products in India.',
    features: [
      'Pan-India delivery',
      'Secure packaging',
      'Real-time tracking',
      'Insurance coverage'
    ]
  },
  {
    icon: CheckCircle,
    title: 'Quality Assurance',
    description: 'Rigorous quality control processes ensuring every piece meets international standards and your specifications.',
    features: [
      'Multi-stage inspection',
      'ISO certified processes',
      'Material testing',
      'Quality certificates'
    ]
  },
  {
    icon: HeadphonesIcon,
    title: 'Consultation Services',
    description: 'Expert guidance on material selection, application, and maintenance for your specific project needs.',
    features: [
      'Material selection advice',
      'Technical support',
      'Installation guidance',
      'Maintenance tips'
    ]
  }
];

export function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-gray-200">Comprehensive solutions for all your natural stone needs</p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg border border-border hover:border-accent hover:shadow-lg transition-all"
                >
                  <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From product discovery to doorstep delivery, we keep everything simple and transparent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold mb-2">Inquiry & Consultation</h3>
              <p className="text-sm text-muted-foreground">Share your requirements and get expert advice</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold mb-2">Quote & Approval</h3>
              <p className="text-sm text-muted-foreground">Receive detailed quote and approve specifications</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold mb-2">Production & QC</h3>
              <p className="text-sm text-muted-foreground">Manufacturing with rigorous quality checks</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-semibold mb-2">Dispatch & Delivery</h3>
              <p className="text-sm text-muted-foreground">Safe packaging and timely delivery across India</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Shopping?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Reach out for product guidance and quick pricing for your home or interior project
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/request-quote"
              className="px-8 py-4 bg-accent text-accent-foreground hover:bg-accent-hover transition-colors rounded"
            >
              Get Pricing
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 transition-colors rounded border border-white/20"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
