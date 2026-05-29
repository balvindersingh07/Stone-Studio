import { useState } from 'react';
import { Check, ArrowRight, ArrowLeft, FileText } from 'lucide-react';

const steps = ['Product Details', 'Quantity & Specifications', 'Delivery Info', 'Contact Details'];

export function RequestQuotePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    product: '',
    category: '',
    finish: '',
    quantity: '',
    unit: 'sq.ft',
    size: '',
    thickness: '',
    country: '',
    port: '',
    shippingMethod: '',
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white p-12 rounded-lg text-center">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Pricing Request Submitted!</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Thank you for your interest. Our India support team will review your requirements and share pricing within 24 hours.
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="/"
                className="px-6 py-3 bg-accent text-accent-foreground hover:bg-accent-hover transition-colors rounded"
              >
                Back to Home
              </a>
              <a
                href="/products"
                className="px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors rounded"
              >
                Browse Products
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Get Pricing</h1>
          <p className="text-xl text-gray-200">Get quick pricing and delivery estimates for your selected products</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        index <= currentStep
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {index < currentStep ? <Check className="w-5 h-5" /> : index + 1}
                    </div>
                    <div className="mt-2 text-sm text-center hidden md:block">{step}</div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-4 ${
                        index < currentStep ? 'bg-accent' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg border border-border">
            {/* Step 1: Product Details */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Product Details</h2>
                <div>
                  <label className="block mb-2">Product Category *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select Category</option>
                    <option value="indian-bricks">Indian Bricks</option>
                    <option value="india-brick-tiles">India Brick Tiles</option>
                    <option value="floor-tiles">Floor Tiles</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-2">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., Premium Red Clay Brick"
                  />
                </div>
                <div>
                  <label className="block mb-2">Finish Type *</label>
                  <select
                    required
                    value={formData.finish}
                    onChange={(e) => setFormData({ ...formData, finish: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select Finish</option>
                    <option value="polished">Polished</option>
                    <option value="honed">Honed</option>
                    <option value="flamed">Flamed</option>
                    <option value="brushed">Brushed</option>
                    <option value="sandblasted">Sandblasted</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 2: Quantity & Specifications */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Quantity & Specifications</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2">Quantity *</label>
                    <input
                      type="number"
                      required
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="1000"
                    />
                  </div>
                  <div>
                    <label className="block mb-2">Unit *</label>
                    <select
                      required
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="sq.ft">Square Feet</option>
                      <option value="sq.m">Square Meters</option>
                      <option value="slabs">Slabs</option>
                      <option value="tiles">Tiles</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block mb-2">Size/Dimensions *</label>
                  <input
                    type="text"
                    required
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., 600x600mm or Custom"
                  />
                </div>
                <div>
                  <label className="block mb-2">Thickness *</label>
                  <input
                    type="text"
                    required
                    value={formData.thickness}
                    onChange={(e) => setFormData({ ...formData, thickness: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., 20mm or 3/4 inch"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Delivery Info */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Delivery Information</h2>
                <div>
                  <label className="block mb-2">Delivery State *</label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., Rajasthan"
                  />
                </div>
                <div>
                  <label className="block mb-2">Delivery City *</label>
                  <input
                    type="text"
                    required
                    value={formData.port}
                    onChange={(e) => setFormData({ ...formData, port: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., Jaipur"
                  />
                </div>
                <div>
                  <label className="block mb-2">Delivery Preference *</label>
                  <select
                    required
                    value={formData.shippingMethod}
                    onChange={(e) => setFormData({ ...formData, shippingMethod: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select Delivery Preference</option>
                    <option value="standard">Standard Delivery (5-7 days)</option>
                    <option value="priority">Priority Delivery (2-4 days)</option>
                    <option value="pickup">Warehouse Pickup</option>
                    <option value="flexible">Flexible (Recommend)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 4: Contact Details */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Contact Details</h2>
                <div>
                  <label className="block mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block mb-2">Apartment / Project Name</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., Palm Residency"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                <div>
                  <label className="block mb-2">Additional Requirements</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="Any special requirements or additional information..."
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              {currentStep > 0 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors rounded flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </button>
              )}
              {currentStep < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-3 bg-accent text-accent-foreground hover:bg-accent-hover transition-colors rounded flex items-center gap-2 ml-auto"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-8 py-3 bg-accent text-accent-foreground hover:bg-accent-hover transition-colors rounded flex items-center gap-2 ml-auto"
                >
                  <FileText className="w-4 h-4" />
                  Submit Pricing Request
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
