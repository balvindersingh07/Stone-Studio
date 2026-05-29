import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1694378061128-d3df24b1ae47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtYXJibGUlMjBncmFuaXRlJTIwc3RvbmUlMjB0ZXh0dXJlJTIwbHV4dXJ5fGVufDF8fHx8MTc4MDA0MjQ2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Premium Natural Stone For Indian Homes',
    subtitle: 'Modern granite, marble, and sandstone collections for every space',
    cta: 'Explore Products'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1536501483244-925da0b87089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZSUyMHN0b25lJTIwZmFjYWRlfGVufDF8fHx8MTc4MDA0MjQ2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Pan-India Fast Delivery',
    subtitle: 'Reliable shipping and installation support across major Indian cities',
    cta: 'Check Delivery Options'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYXRlcmlhbHMlMjBmYWN0b3J5JTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3ODAwNDI0NjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Modern B2C Shopping Experience',
    subtitle: 'Browse finishes, compare prices, and order with confidence',
    cta: 'Our Services'
  }
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-[640px] overflow-hidden rounded-b-[2rem] soft-shadow">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-[#1f2937]/45" />
          </div>
          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl text-white glass-card rounded-3xl p-8 md:p-10 soft-shadow">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 premium-title">{slide.title}</h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">{slide.subtitle}</p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl luxury-button transition-all"
              >
                {slide.cta}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="hidden lg:flex ml-auto flex-col gap-4">
              <div className="glass-card soft-shadow rounded-2xl p-4 floating-card">
                <p className="text-xs text-white/80 uppercase tracking-wide">Design Quality</p>
                <p className="text-lg font-semibold">Premium Architecture</p>
              </div>
              <div className="glass-card soft-shadow rounded-2xl p-4 floating-card delay-1">
                <p className="text-xs text-white/80 uppercase tracking-wide">Material Depth</p>
                <p className="text-lg font-semibold">3D Surface Experience</p>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-accent w-8' : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
