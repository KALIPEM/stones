
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, MessageCircle, FileText, Phone, MapPin, Share2 } from 'lucide-react';
import { PRODUCTS } from '../constants';

const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return (
    <div className="py-24 text-center">
      <h2 className="text-2xl font-bold">Product not found.</h2>
      <Link to="/products" className="text-slate-600 underline">Back to catalogue</Link>
    </div>
  );

  const whatsappLink = `https://wa.me/19876543210?text=Hi, I am interested in ${product.name}. Please share price and availability.`;

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <div className="flex items-center space-x-2 text-sm text-slate-400 mb-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <Link to="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link to="/products" className="hover:text-slate-900">Catalogue</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-slate-900 font-medium truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images Section */}
          <div className="space-y-4">
            <div className="aspect-square rounded-[2rem] overflow-hidden bg-slate-100 shadow-inner">
              <img 
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-slate-900 scale-95' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-col">
            <div className="mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-widest rounded-full">
                  {product.category}
                </span>
                {product.isPremium && (
                  <span className="px-3 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Premium Collection
                  </span>
                )}
                {product.isImported && (
                  <span className="px-3 py-1 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Imported
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-slate-900">{product.name}</h1>
              <p className="text-lg text-slate-500 font-light leading-relaxed">{product.description}</p>
            </div>

            {/* Spec Table */}
            <div className="bg-slate-50 rounded-3xl p-8 mb-8 border border-slate-100">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Technical Specifications</h3>
              <div className="grid grid-cols-2 gap-y-6 text-sm">
                <div>
                  <p className="text-slate-400 mb-1">Material Type</p>
                  <p className="font-semibold text-slate-900">{product.material}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Standard Thickness</p>
                  <p className="font-semibold text-slate-900">{product.thickness}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Available Finishes</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {product.finish.map(f => (
                      <span key={f} className="px-2 py-0.5 bg-white text-slate-600 rounded-md border border-slate-200 text-xs">{f}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">Sizes Available</p>
                  <p className="font-semibold text-slate-900">{product.sizes.join(', ')}</p>
                </div>
              </div>
            </div>

            {/* Applications */}
            <div className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Recommended For</h3>
              <div className="flex flex-wrap gap-2">
                {product.applications.map(app => (
                  <span key={app} className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-full">
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-auto space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={whatsappLink}
                  className="flex-1 flex items-center justify-center space-x-2 py-4 bg-green-600 text-white rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp for Price</span>
                </a>
                <Link 
                  to="/contact"
                  className="flex-1 flex items-center justify-center space-x-2 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
                >
                  <FileText className="w-5 h-5" />
                  <span>Request Full Quote</span>
                </Link>
              </div>
              <div className="flex items-center justify-center space-x-8 py-4 border-t border-slate-100">
                <button className="flex items-center space-x-2 text-slate-400 hover:text-slate-900 transition-colors text-sm">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
                <div className="h-4 w-[1px] bg-slate-100"></div>
                <button className="flex items-center space-x-2 text-slate-400 hover:text-slate-900 transition-colors text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>View in Showroom</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      <section className="bg-slate-50 py-24 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-12">Similar Materials</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="group block bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-slate-900 truncate">{p.name}</h4>
                  <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">{p.category}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
