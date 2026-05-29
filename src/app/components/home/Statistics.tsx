import { useEffect, useState, useRef } from 'react';
import { Award, Globe, Package, Users } from 'lucide-react';

const stats = [
  {
    icon: Award,
    value: 29,
    label: 'Years of Excellence',
    suffix: '+'
  },
  {
    icon: Globe,
    value: 28,
    label: 'States Delivered',
    suffix: ''
  },
  {
    icon: Package,
    value: 500,
    label: 'Product Varieties',
    suffix: '+'
  },
  {
    icon: Users,
    value: 15000,
    label: 'Happy Homeowners',
    suffix: '+'
  }
];

function Counter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const steps = 60;
          const increment = end / steps;
          const stepDuration = duration / steps;

          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, stepDuration);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return <div ref={ref}>{count}</div>;
}

export function Statistics() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-[#2d394e] text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center glass-card rounded-2xl p-6 soft-shadow premium-hover">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                  <Icon className="w-8 h-8 text-accent-foreground" />
                </div>
                <div className="text-5xl font-bold mb-2 text-accent">
                  <Counter end={stat.value} />
                  {stat.suffix}
                </div>
                <div className="text-lg text-gray-300">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
