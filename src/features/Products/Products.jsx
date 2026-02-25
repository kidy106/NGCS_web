import { useState } from 'react';
import ProductComments from './ProductComments';

const Products = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const products = [
    {
      id: 1,
      title: 'Custom Web Applications',
      description: 'Tailored, full-stack solutions built with modern frameworks. Scalable, secure, and designed for growth.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
    {
      id: 2,
      title: 'E-Commerce Platforms',
      description: 'Complete online stores with seamless checkout, inventory management, and payment integrations.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      id: 3,
      title: 'API & Integration Services',
      description: 'Connect your systems with robust APIs, third-party integrations, and automated workflows.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Cloud & DevOps Solutions',
      description: 'Deploy, scale, and maintain applications with CI/CD pipelines and cloud infrastructure.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="products" className="section-padding bg-navy-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Our Products & Services
          </h2>
          <p className="text-lg text-navy-600">
            Comprehensive web development solutions tailored to your business needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-8 border border-navy-100 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-xl bg-electric-blue text-white flex items-center justify-center mb-6">
                {product.icon}
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">{product.title}</h3>
              <p className="text-navy-600">{product.description}</p>
              <button
                type="button"
                onClick={() => setExpandedCard(expandedCard === product.id ? null : product.id)}
                className="mt-4 text-electric-blue font-semibold hover:text-electric-dark flex items-center gap-1 transition-colors"
              >
                {expandedCard === product.id ? 'Hide comments' : 'Comment on this product'}
                <svg
                  className={`w-4 h-4 transition-transform ${expandedCard === product.id ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {expandedCard === product.id && (
                <ProductComments productId={product.id} productName={product.title} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
