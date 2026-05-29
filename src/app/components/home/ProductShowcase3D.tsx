import { Cuboid, Gem, Layers } from 'lucide-react';

const showcase = [
  { icon: Gem, title: 'Marble Blocks', image: 'https://images.unsplash.com/photo-1694378061128-d3df24b1ae47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  { icon: Cuboid, title: 'Granite Blocks', image: 'https://images.unsplash.com/photo-1536501483244-925da0b87089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  { icon: Layers, title: 'Architectural Surfaces', image: 'https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
];

export function ProductShowcase3D() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="layered-section rounded-3xl p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showcase.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`depth-card premium-hover rounded-2xl overflow-hidden floating-card ${index === 1 ? 'delay-1' : ''} ${index === 2 ? 'delay-2' : ''}`}
                >
                  <div className="relative h-48">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-xl glass-card flex items-center justify-center text-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="absolute bottom-4 left-4 text-white text-lg font-semibold premium-title">{item.title}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
