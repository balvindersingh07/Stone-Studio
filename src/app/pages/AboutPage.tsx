import { Target, Eye, Users, Award, MapPin, Factory } from 'lucide-react';

const timeline = [
  { year: '1995', event: 'Company founded with first quarry in Rajasthan' },
  { year: '2000', event: 'ISO 9001 certification achieved' },
  { year: '2005', event: 'Expanded retail operations across major Indian cities' },
  { year: '2010', event: 'Opened state-of-the-art processing facility' },
  { year: '2015', event: 'Reached milestone of 1000+ satisfied clients' },
  { year: '2020', event: 'Launched pan-India B2C delivery network' },
  { year: '2024', event: 'Celebrating 29 years of excellence' }
];

const team = [
  {
    name: 'Rajesh Kumar',
    position: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400'
  },
  {
    name: 'Priya Sharma',
    position: 'Retail Operations Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400'
  },
  {
    name: 'Michael Chen',
    position: 'Quality Assurance Head',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400'
  },
  {
    name: 'Sarah Johnson',
    position: 'Customer Experience Manager',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400'
  }
];

export function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYXRlcmlhbHMlMjBmYWN0b3J5JTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3ODAwNDI0NjV8MA&ixlib=rb-4.1.0&q=80&w=1080)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div>
            <h1 className="text-5xl font-bold mb-4">About Stone Studio India</h1>
            <p className="text-xl text-gray-200">Building a legacy of quality since 1995</p>
          </div>
        </div>
      </div>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-center">Our Story</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Founded in 1995, Stone Studio India began as a small family-owned quarry in Rajasthan. Over time, we evolved into a modern B2C stone brand focused on Indian homes and lifestyle spaces.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Today, we serve homeowners, architects, and interior designers across India with curated natural stone collections, reliable service, and transparent pricing.
            </p>
            <p className="text-lg text-muted-foreground">
              From our humble beginnings to becoming a trusted India-first brand, our journey is defined by craftsmanship, service quality, and design-forward thinking.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-lg">
              <Target className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To be India's most trusted natural stone destination by delivering premium quality products, transparent service, and sustainable practices for modern homes.
              </p>
            </div>
            <div className="bg-white p-10 rounded-lg">
              <Eye className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To redefine stone buying in India through modern retail experiences, expert guidance, and dependable delivery for homeowners and design professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 mb-8">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-accent" />
                  {index !== timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <div className="font-bold text-accent text-xl mb-1">{item.year}</div>
                  <div className="text-muted-foreground">{item.event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Unit */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">State-of-the-Art Manufacturing</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our manufacturing facilities span over 100,000 square feet, equipped with the latest Italian and German machinery for precision cutting, polishing, and finishing.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Factory className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Advanced Processing</h4>
                    <p className="text-muted-foreground">CNC machines and automated systems ensure precision</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Strategic Location</h4>
                    <p className="text-muted-foreground">Close proximity to quarries and key Indian logistics hubs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Quality Systems</h4>
                    <p className="text-muted-foreground">ISO certified processes and quality control</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYXRlcmlhbHMlMjBmYWN0b3J5JTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3ODAwNDI0NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Manufacturing facility"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Meet Our Leadership Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced professionals dedicated to delivering excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-accent text-sm">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* India Presence */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">India Presence</h2>
            <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto">
              With delivery and project support across India, we are a trusted partner for residential and boutique commercial spaces.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              <div>
                <div className="text-4xl font-bold text-accent mb-2">28</div>
                <div className="text-gray-300">States</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">120+</div>
                <div className="text-gray-300">Cities</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">100+</div>
                <div className="text-gray-300">Employees</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">10</div>
                <div className="text-gray-300">Quarries</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">2000+</div>
                <div className="text-gray-300">Clients</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
