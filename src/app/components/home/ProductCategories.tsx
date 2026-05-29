import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Indian Bricks',
    slug: 'indian-bricks',
    image: 'https://images.unsplash.com/photo-1495578942200-c5f5d2137def?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    description: 'Strong, long-lasting Indian clay bricks for homes and boundary walls',
    productCount: 85
  },
  {
    id: 2,
    name: 'India Brick Tiles',
    slug: 'india-brick-tiles',
    image: 'https://images.unsplash.com/photo-1551893478-d726eaf0442c?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    description: 'Designer brick tiles for feature walls, facades, and cafe-style interiors',
    productCount: 64
  },
  {
    id: 3,
    name: 'Floor Tiles',
    slug: 'floor-tiles',
    image: 'https://images.unsplash.com/photo-1600328604921-300918f36018?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    description: 'Anti-skid and premium finish floor tiles for indoor and outdoor spaces',
    productCount: 112
  }
];

export function ProductCategories() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 premium-title gold-line inline-block">Our Product Categories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore top-selling categories for modern Indian homes and projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              className="group glass-card soft-shadow rounded-2xl overflow-hidden premium-hover transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-2xl font-semibold mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-200">{category.productCount}+ Products</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground mb-4">{category.description}</p>
                <div className="flex items-center text-accent group-hover:gap-2 transition-all">
                  <span>View Products</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
