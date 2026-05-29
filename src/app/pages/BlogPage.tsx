import { Link } from 'react-router';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'Indian Bricks vs Fly Ash Bricks: The Right Choice for Home Construction',
    excerpt:
      'A practical comparison to help you choose the right brick type for foundations, boundary walls, and long-term structural strength.',
    category: 'Indian Bricks',
    date: 'May 2026',
    image:
      'https://images.unsplash.com/photo-1495578942200-c5f5d2137def?fm=jpg&q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'How to Design Feature Walls with India Brick Tiles',
    excerpt:
      'Explore low-maintenance design ideas and modern color combinations for living rooms, cafe-style kitchens, and balcony walls.',
    category: 'India Brick Tiles',
    date: 'May 2026',
    image:
      'https://images.unsplash.com/photo-1551893478-d726eaf0442c?fm=jpg&q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Floor Tiles Buying Guide: Anti-Skid, Glossy, or Matte?',
    excerpt:
      'A simple guide to selecting the right tile finish for bathrooms, bedrooms, and outdoor areas, with budget and durability tips.',
    category: 'Floor Tiles',
    date: 'May 2026',
    image:
      'https://images.unsplash.com/photo-1600328604921-300918f36018?fm=jpg&q=80&w=1600&auto=format&fit=crop',
  },
];

export function BlogPage() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-16 rounded-b-[2rem] soft-shadow">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4 premium-title">Blog & Buying Guides</h1>
          <p className="text-xl text-gray-200">
            India-focused tips and ideas for Indian Bricks, India Brick Tiles, and Floor Tiles.
          </p>
        </div>
      </div>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.id} className="glass-card soft-shadow rounded-2xl overflow-hidden premium-hover transition-shadow">
                <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Tag className="w-4 h-4" />
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold mb-3">{post.title}</h2>
                  <p className="text-muted-foreground mb-5">{post.excerpt}</p>
                  <Link to="/request-quote" className="inline-flex items-center gap-2 text-accent hover:underline font-medium">
                    Get Pricing
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
