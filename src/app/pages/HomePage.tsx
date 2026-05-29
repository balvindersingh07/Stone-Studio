import { HeroSlider } from '../components/home/HeroSlider';
import { ProductCategories } from '../components/home/ProductCategories';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { Statistics } from '../components/home/Statistics';
import { Testimonials } from '../components/home/Testimonials';
import { CTASection } from '../components/home/CTASection';
import { ProductShowcase3D } from '../components/home/ProductShowcase3D';
import { ExportMap3D } from '../components/home/ExportMap3D';
import { Factory, Leaf, Shield, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';

export function HomePage() {
  return (
    <div>
      <HeroSlider />

      {/* Company Introduction */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center depth-card rounded-3xl p-8 md:p-12">
            <div>
              <h2 className="text-4xl font-bold mb-6 premium-title gold-line inline-block">Modern Natural Stone Store For India</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Stone Studio India is a modern B2C destination for premium natural stone, including granite, marble, sandstone, and decorative finishes for homes and interiors.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                With curated collections, transparent pricing, and fast pan-India delivery, we make it easy for homeowners and designers to shop confidently.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl luxury-button transition-all"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1694378061128-d3df24b1ae47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtYXJibGUlMjBncmFuaXRlJTIwc3RvbmUlMjB0ZXh0dXJlJTIwbHV4dXJ5fGVufDF8fHx8MTc4MDA0MjQ2NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Marble texture"
                className="w-full h-64 object-cover rounded-2xl soft-shadow premium-hover"
              />
              <img
                src="https://images.unsplash.com/photo-1536501483244-925da0b87089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZSUyMHN0b25lJTIwZmFjYWRlfGVufDF8fHx8MTc4MDA0MjQ2NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern architecture"
                className="w-full h-64 object-cover rounded-2xl mt-8 soft-shadow premium-hover"
              />
            </div>
          </div>
        </div>
      </section>

      <ProductCategories />
      <ProductShowcase3D />
      <WhyChooseUs />

      {/* Manufacturing Process */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 premium-title gold-line inline-block">How We Deliver Quality</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From sourcing to doorstep delivery in India, we maintain high standards at every step
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="depth-card rounded-2xl p-6 text-center premium-hover">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Factory className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Extraction</h3>
              <p className="text-sm text-muted-foreground">Sustainable quarrying from our owned mines</p>
            </div>
            <div className="depth-card rounded-2xl p-6 text-center premium-hover">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Processing</h3>
              <p className="text-sm text-muted-foreground">Advanced cutting and finishing technology</p>
            </div>
            <div className="depth-card rounded-2xl p-6 text-center premium-hover">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Quality Control</h3>
              <p className="text-sm text-muted-foreground">Rigorous inspection at multiple stages</p>
            </div>
            <div className="depth-card rounded-2xl p-6 text-center premium-hover">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Delivery</h3>
              <p className="text-sm text-muted-foreground">Secure packaging and on-time dispatch across India</p>
            </div>
          </div>
        </div>
      </section>

      <Statistics />
      <ExportMap3D />

      {/* Certifications */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 premium-title gold-line inline-block">Quality Standards & Trust</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our quality commitment is backed by strict checks and recognized standards
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="w-32 h-32 glass-card soft-shadow premium-hover rounded-2xl flex items-center justify-center p-4">
              <div className="text-center">
                <div className="font-bold text-2xl text-accent">ISO</div>
                <div className="text-xs">9001:2015</div>
              </div>
            </div>
            <div className="w-32 h-32 glass-card soft-shadow premium-hover rounded-2xl flex items-center justify-center p-4">
              <div className="text-center">
                <div className="font-bold text-2xl text-accent">ISO</div>
                <div className="text-xs">14001:2015</div>
              </div>
            </div>
            <div className="w-32 h-32 glass-card soft-shadow premium-hover rounded-2xl flex items-center justify-center p-4">
              <div className="text-center">
                <div className="font-bold text-2xl text-accent">CE</div>
                <div className="text-xs">Certified</div>
              </div>
            </div>
            <div className="w-32 h-32 glass-card soft-shadow premium-hover rounded-2xl flex items-center justify-center p-4">
              <div className="text-center">
                <div className="font-bold text-2xl text-accent">ASTM</div>
                <div className="text-xs">Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <CTASection />
    </div>
  );
}
