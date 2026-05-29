import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rohit Mehta',
    company: 'Homeowner, Ahmedabad',
    country: 'India',
    rating: 5,
    text: 'Amazing quality and smooth service. We selected kitchen granite online and it was delivered in just a few days exactly as promised.'
  },
  {
    id: 2,
    name: 'Ananya Kapoor',
    company: 'Interior Designer, Delhi',
    country: 'India',
    rating: 5,
    text: 'The marble collection is beautiful and modern. My clients love the finish quality and transparent pricing model.'
  },
  {
    id: 3,
    name: 'Sandeep Nair',
    company: 'Villa Owner, Kochi',
    country: 'India',
    rating: 5,
    text: 'Great B2C experience from selection to doorstep delivery. Support team helped us choose the right sandstone for outdoor areas.'
  }
];

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 premium-title gold-line inline-block">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Loved by homeowners and designers across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="glass-card soft-shadow premium-hover p-8 rounded-2xl transition-shadow relative"
            >
              <Quote className="w-10 h-10 text-accent/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
              <div>
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                <div className="text-sm text-accent">{testimonial.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
