import { Package, ShoppingCart, Users, TrendingUp, FileText, MessageSquare } from 'lucide-react';
import { Link } from 'react-router';

const stats = [
  { icon: ShoppingCart, label: 'Total Orders', value: '1,234', change: '+12%', color: 'text-blue-600' },
  { icon: Package, label: 'Products', value: '567', change: '+5%', color: 'text-green-600' },
  { icon: Users, label: 'Customers', value: '2,891', change: '+8%', color: 'text-purple-600' },
  { icon: TrendingUp, label: 'Revenue', value: 'Rs 4.58Cr', change: '+15%', color: 'text-accent' }
];

const recentOrders = [
  { id: '1001', customer: 'John Construction Ltd.', product: 'Black Galaxy Granite', quantity: '500 sq.ft', status: 'Processing' },
  { id: '1002', customer: 'ABC Builders', product: 'Carrara Marble', quantity: '750 sq.ft', status: 'Shipped' },
  { id: '1003', customer: 'XYZ Developers', product: 'Sandstone', quantity: '1000 sq.ft', status: 'Pending' },
  { id: '1004', customer: 'Smith Architects', product: 'Limestone', quantity: '600 sq.ft', status: 'Delivered' }
];

const recentInquiries = [
  { id: 1, name: 'Sarah Wilson', email: 'sarah@example.com', subject: 'Quote Request', date: '2 hours ago' },
  { id: 2, name: 'Michael Brown', email: 'michael@example.com', subject: 'Product Info', date: '5 hours ago' },
  { id: 3, name: 'Emma Davis', email: 'emma@example.com', subject: 'Shipping Query', date: '1 day ago' }
];

export function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
                <span className="text-accent font-bold text-xl">SE</span>
              </div>
              <div>
                <div className="font-semibold">Stone Studio India Admin</div>
                <div className="text-xs text-gray-300">Dashboard</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/" className="text-sm hover:text-accent transition-colors">
                View Website
              </Link>
              <button className="text-sm hover:text-accent transition-colors">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                  <span className="text-sm text-green-600 font-semibold">{stat.change}</span>
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Recent Orders</h2>
              <Link to="/admin/orders" className="text-sm text-accent hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div className="flex-1">
                    <div className="font-semibold">#{order.id}</div>
                    <div className="text-sm text-muted-foreground">{order.customer}</div>
                    <div className="text-xs text-muted-foreground">{order.product} - {order.quantity}</div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                    order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Inquiries */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Recent Inquiries</h2>
              <Link to="/admin/inquiries" className="text-sm text-accent hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentInquiries.map((inquiry) => (
                <div key={inquiry.id} className="py-3 border-b border-border last:border-0">
                  <div className="flex items-start justify-between mb-1">
                    <div className="font-semibold">{inquiry.name}</div>
                    <div className="text-xs text-muted-foreground">{inquiry.date}</div>
                  </div>
                  <div className="text-sm text-muted-foreground mb-1">{inquiry.email}</div>
                  <div className="text-sm">{inquiry.subject}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
              <Package className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="font-semibold">Add Product</div>
            </button>
            <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
              <Users className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="font-semibold">Manage Customers</div>
            </button>
            <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
              <FileText className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="font-semibold">View Reports</div>
            </button>
            <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center">
              <MessageSquare className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="font-semibold">Messages</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
