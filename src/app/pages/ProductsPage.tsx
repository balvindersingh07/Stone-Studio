import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Search, Filter, Download, Eye } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Premium Red Clay Brick',
    category: 'indian-bricks',
    image: 'https://images.unsplash.com/photo-1519418482467-96eca39b3f1b?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 14/piece',
    origin: 'India'
  },
  {
    id: 2,
    name: 'Machine Pressed Brick',
    category: 'indian-bricks',
    image: 'https://images.unsplash.com/photo-1495578942200-c5f5d2137def?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 18/piece',
    origin: 'India'
  },
  {
    id: 3,
    name: 'Fly Ash Brick',
    category: 'indian-bricks',
    image: 'https://images.unsplash.com/photo-1770651916663-374f1a7286ae?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 12/piece',
    origin: 'India'
  },
  {
    id: 4,
    name: 'Rustic Brick Wall Tile',
    category: 'india-brick-tiles',
    image: 'https://images.unsplash.com/photo-1551893478-d726eaf0442c?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 95/sq.ft',
    origin: 'India'
  },
  {
    id: 5,
    name: 'Vintage Brick Cladding Tile',
    category: 'india-brick-tiles',
    image: 'https://images.unsplash.com/photo-1506367797262-92b157df3c61?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 110/sq.ft',
    origin: 'India'
  },
  {
    id: 6,
    name: 'Terracotta Brick Strip Tile',
    category: 'india-brick-tiles',
    image: 'https://images.unsplash.com/photo-1660832617537-a50694234f58?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 88/sq.ft',
    origin: 'India'
  },
  {
    id: 7,
    name: 'Matt Ceramic Floor Tile',
    category: 'floor-tiles',
    image: 'https://images.unsplash.com/photo-1600328604921-300918f36018?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 52/sq.ft',
    origin: 'India'
  },
  {
    id: 8,
    name: 'Glossy Vitrified Floor Tile',
    category: 'floor-tiles',
    image: 'https://images.unsplash.com/photo-1534503442463-e0ddba45cf4c?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 74/sq.ft',
    origin: 'India'
  },
  {
    id: 9,
    name: 'Outdoor Anti-Skid Tile',
    category: 'floor-tiles',
    image: 'https://images.unsplash.com/photo-1570881826833-ad7b98b7dffe?fm=jpg&q=80&w=1600&auto=format&fit=crop',
    price: 'Rs 68/sq.ft',
    origin: 'India'
  }
];

const categories = ['all', 'indian-bricks', 'india-brick-tiles', 'floor-tiles'];
const categoryLabels: Record<string, string> = {
  all: 'All',
  'indian-bricks': 'Indian Bricks',
  'india-brick-tiles': 'India Brick Tiles',
  'floor-tiles': 'Floor Tiles',
};

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const selectedCategory = searchParams.get('category') || 'all';

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-16 rounded-b-[2rem] soft-shadow">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4 premium-title">Our Products</h1>
          <p className="text-xl text-gray-200">Discover modern natural stone collections for Indian homes</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 glass-card soft-shadow rounded-2xl p-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-white/85"
            />
          </div>
          <button className="px-6 py-3 rounded-xl luxury-button transition-all flex items-center gap-2 justify-center">
            <Download className="w-5 h-5" />
            Download Catalog
          </button>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSearchParams(category === 'all' ? {} : { category })}
              className={`px-6 py-2 rounded-full transition-colors capitalize ${
                selectedCategory === category
                  ? 'bg-accent text-accent-foreground soft-shadow'
                  : 'glass-card hover:bg-muted/50'
              }`}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="glass-card soft-shadow rounded-2xl overflow-hidden premium-hover transition-all group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <Link
                    to={`/products/${product.id}`}
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-accent transition-colors soft-shadow"
                  >
                    <Eye className="w-5 h-5" />
                  </Link>
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs text-accent uppercase mb-2">{categoryLabels[product.category]}</div>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Origin: {product.origin}</span>
                  <span className="font-bold text-accent">{product.price}</span>
                </div>
                <Link
                  to={`/products/${product.id}`}
                  className="mt-4 block text-center px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors rounded-xl"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
