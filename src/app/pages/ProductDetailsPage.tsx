import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Check, FileDown, ShoppingCart } from 'lucide-react';

export function ProductDetailsPage() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);

  const product = {
    name: 'Premium Red Clay Brick',
    category: 'Indian Bricks',
    price: 'Rs 14/piece',
    origin: 'India',
    description: 'Premium Red Clay Brick is a durable and high-strength brick ideal for homes, boundary walls, and renovation projects. It offers consistent size, better finish, and long-term performance in Indian weather.',
    images: [
      'https://images.unsplash.com/photo-1519418482467-96eca39b3f1b?fm=jpg&q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1495578942200-c5f5d2137def?fm=jpg&q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1770651916663-374f1a7286ae?fm=jpg&q=80&w=1600&auto=format&fit=crop'
    ],
    specifications: {
      'Density': '1.8 - 2.0 g/cm3',
      'Water Absorption': '< 15%',
      'Compressive Strength': '7.5 - 12 MPa',
      'Flexural Strength': 'N/A',
      'Hardness (Mohs)': 'N/A',
      'Finish Types': 'Natural, Smooth'
    },
    applications: [
      'Residential walls',
      'Boundary walls',
      'Floor base work',
      'Wall Cladding',
      'Garden pathways',
      'Facade accents'
    ],
    sizes: [
      '190x90x90 mm',
      '230x110x75 mm',
      '230x110x70 mm',
      'Modular sizes',
      'Custom sizes available'
    ]
  };

  const relatedProducts = [
    {
      id: 2,
      name: 'Machine Pressed Brick',
      image: 'https://images.unsplash.com/photo-1495578942200-c5f5d2137def?fm=jpg&q=80&w=1000&auto=format&fit=crop',
      price: 'Rs 18/piece'
    },
    {
      id: 3,
      name: 'Vintage Brick Cladding Tile',
      image: 'https://images.unsplash.com/photo-1551893478-d726eaf0442c?fm=jpg&q=80&w=1000&auto=format&fit=crop',
      price: 'Rs 110/sq.ft'
    },
    {
      id: 4,
      name: 'Matt Ceramic Floor Tile',
      image: 'https://images.unsplash.com/photo-1534503442463-e0ddba45cf4c?fm=jpg&q=80&w=1000&auto=format&fit=crop',
      price: 'Rs 52/sq.ft'
    }
  ];

  return (
    <div>
      <div className="container mx-auto px-4 py-8">
        <Link to="/products" className="inline-flex items-center gap-2 text-accent hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Gallery */}
          <div>
            <div className="mb-4 rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-accent' : 'border-transparent'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-24 object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div>
            <div className="text-sm text-accent uppercase mb-2">{product.category}</div>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <div className="text-3xl font-bold text-accent mb-6">{product.price}</div>
            <p className="text-muted-foreground mb-6">{product.description}</p>

            <div className="mb-6">
              <div className="text-sm text-muted-foreground mb-1">Origin</div>
              <div className="font-semibold">{product.origin}</div>
            </div>

            <div className="flex gap-4 mb-8">
              <Link
                to="/request-quote"
                className="flex-1 px-6 py-3 bg-accent text-accent-foreground hover:bg-accent-hover transition-colors rounded text-center flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Get Pricing
              </Link>
              <button className="px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors rounded flex items-center gap-2">
                <FileDown className="w-5 h-5" />
                Download Specs
              </button>
            </div>

            {/* Available Sizes */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Available Sizes</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size, index) => (
                  <span key={index} className="px-3 py-1 bg-secondary rounded text-sm">
                    {size}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-secondary p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6">Technical Specifications</h2>
            <div className="space-y-3">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">{key}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="bg-white p-8 rounded-lg border border-border mb-6">
              <h2 className="text-2xl font-bold mb-6">Applications</h2>
              <div className="grid grid-cols-2 gap-3">
                {product.applications.map((app, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{app}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary text-primary-foreground p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Delivery Information (India)</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>Secure packaging for safe in-city and inter-city transit</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>Delivery available across India</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>Quality inspection summary included with every order</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>No container-based minimum order requirement</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-3xl font-bold mb-8">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold mb-2">{product.name}</h3>
                  <div className="text-accent font-bold">{product.price}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
