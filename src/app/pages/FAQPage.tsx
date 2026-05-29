import { MessageCircleQuestion } from 'lucide-react';

const faqs = [
  {
    q: 'What are your main product categories?',
    a: 'We currently offer three core categories: Indian Bricks, India Brick Tiles, and Floor Tiles. All products are available for delivery across India.',
  },
  {
    q: 'Is there a minimum order quantity?',
    a: 'We support flexible quantities for retail customers. For larger construction requirements, we offer custom pricing and bulk dispatch options.',
  },
  {
    q: 'How long does delivery take within India?',
    a: 'Standard delivery typically takes 5-7 days. Priority delivery in selected cities is usually possible within 2-4 days.',
  },
  {
    q: 'Do you offer anti-skid floor tile options?',
    a: 'Yes. We provide anti-skid floor tile finishes for outdoor areas, bathrooms, and stair zones. Size and finish customization is also available.',
  },
  {
    q: 'Can brick tiles be used for both indoor and outdoor applications?',
    a: 'Absolutely. India Brick Tiles work well for feature walls, cafe-style interiors, balcony walls, and selected exterior facades.',
  },
  {
    q: 'How can I get a price quotation?',
    a: 'Simply submit the "Get Pricing" form. Our team shares a detailed quotation within 24 hours based on your category, quantity, and delivery location.',
  },
];

export function FAQPage() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-16 rounded-b-[2rem] soft-shadow">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4 premium-title">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-200">
            Clear answers to common questions about our products and delivery services across India.
          </p>
        </div>
      </div>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((item, index) => (
              <div key={index} className="glass-card soft-shadow rounded-2xl p-6 premium-hover">
                <h2 className="text-lg font-semibold mb-3 flex items-start gap-2">
                  <MessageCircleQuestion className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  {item.q}
                </h2>
                <p className="text-muted-foreground pl-7">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
