import { Link } from 'react-router';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <span className="text-accent font-bold text-2xl">SE</span>
              </div>
              <div>
                <div className="font-semibold text-xl">Stone Studio India</div>
                <div className="text-xs text-gray-300">Modern B2C Natural Stone</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Premium granite, marble, sandstone, and decor stone collections with reliable doorstep delivery across India.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold mb-4 text-accent">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-1"><ArrowRight className="w-3 h-3" /> About Us</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Products</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Services</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Blog</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-1"><ArrowRight className="w-3 h-3" /> FAQ</Link></li>
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold mb-4 text-accent">Products</h3>
            <ul className="space-y-2">
              <li><Link to="/products?category=indian-bricks" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Indian Bricks</Link></li>
              <li><Link to="/products?category=india-brick-tiles" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-1"><ArrowRight className="w-3 h-3" /> India Brick Tiles</Link></li>
              <li><Link to="/products?category=floor-tiles" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Floor Tiles</Link></li>
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold mb-4 text-accent">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">123 Stone Avenue, Jaipur, Rajasthan 302001, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-accent transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:hello@stonestudio.in" className="text-gray-300 hover:text-accent transition-colors">hello@stonestudio.in</a>
              </li>
            </ul>
            <div className="mt-4">
              <h4 className="font-semibold mb-2 text-accent">Business Hours</h4>
              <p className="text-gray-300 text-sm">Mon - Fri: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-300 text-sm">Sat: 9:00 AM - 2:00 PM</p>
              <p className="text-gray-300 text-sm">Sun: Closed</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-300 text-sm">
              © {currentYear} Stone Studio India. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="text-gray-300 hover:text-accent transition-colors text-sm">Privacy Policy</Link>
              <Link to="/terms-conditions" className="text-gray-300 hover:text-accent transition-colors text-sm">Terms & Conditions</Link>
              <Link to="/sitemap" className="text-gray-300 hover:text-accent transition-colors text-sm">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
