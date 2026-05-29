import { Link } from 'react-router';
import { ArrowRight, FileText } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center glass-card soft-shadow rounded-3xl p-10 md:p-14 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Upgrade Your Space?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Get quick pricing, finish suggestions, and delivery support for your home project anywhere in India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/request-quote"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl luxury-button transition-all"
            >
              <FileText className="w-5 h-5" />
              Get Pricing
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/20"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
