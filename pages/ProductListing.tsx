
import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, X, ChevronRight, MessageCircle } from 'lucide-react';
import { PRODUCTS, MATERIALS, FINISHES, APPLICATIONS } from '../constants';
import { Product } from '../types';

// Fix: Use React.FC to explicitly type the component, allowing standard React props like 'key'
const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300">
    <div className="relative h-64 overflow-hidden">
      <img 
        src={product.images[0]} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {product.isPremium && (
        <span className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
          Premium
        </span>
      )}
      <Link 
        to={`/product/${product.id}`}
        className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
      >
        <span className="px-6 py-2 bg-white text-slate-900 rounded-full font-bold text-sm">View Details</span>
      </Link>
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{product.category}</p>
        <div className="flex space-x-1">
          {product.finish.slice(0, 2).map(f => (
            <span key={f} className="text-[10px] px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md border border-slate-100">{f}</span>
          ))}
        </div>
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-slate-600 transition-colors">{product.name}</h3>
      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <p className="text-sm font-medium text-slate-500">{product.sizes[0]}</p>
        <a 
          href={`https://wa.me/19876543210?text=Hi, I am interested in ${product.name}. Please share details.`}
          className="p-2 bg-green-50 text-green-600 rounded-full hover:bg-green-600 hover:text-white transition-all"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </div>
  </div>
);

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const activeCategory = searchParams.get('category') || 'All';
  const activeFinish = searchParams.get('finish') || 'All';

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const finishMatch = activeFinish === 'All' || p.finish.includes(activeFinish as any);
      return catMatch && finishMatch;
    });
  }, [activeCategory, activeFinish]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'All') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex items-center space-x-2 text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-slate-900">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-900 font-medium">Catalogue</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Explore Our Collection</h1>
          <p className="text-slate-500">Discover over {PRODUCTS.length}+ premium surfaces for your luxury projects.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="lg:hidden flex items-center justify-center space-x-2 w-full py-4 bg-white border border-slate-200 rounded-2xl font-bold shadow-sm"
          >
            <Filter className="w-5 h-5" />
            <span>Filters & Sorting</span>
          </button>

          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 space-y-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Material</h3>
              <div className="space-y-2">
                {['All', ...MATERIALS].map(mat => (
                  <button
                    key={mat}
                    onClick={() => updateFilter('category', mat)}
                    className={`block w-full text-left px-4 py-2 rounded-xl text-sm transition-all ${
                      activeCategory === mat ? 'bg-slate-900 text-white font-bold' : 'text-slate-600 hover:bg-white'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Finish</h3>
              <div className="space-y-2">
                {['All', ...FINISHES].map(f => (
                  <button
                    key={f}
                    onClick={() => updateFilter('finish', f)}
                    className={`block w-full text-left px-4 py-2 rounded-xl text-sm transition-all ${
                      activeFinish === f ? 'bg-slate-900 text-white font-bold' : 'text-slate-600 hover:bg-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center bg-white rounded-[3rem] border border-dashed border-slate-300">
                <p className="text-slate-400">No products found matching your filters.</p>
                <button 
                  onClick={() => setSearchParams({})}
                  className="mt-4 text-slate-900 font-bold underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)}></div>
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            
            <div className="flex-grow overflow-y-auto space-y-8 scrollbar-hide">
              {/* Material Mobile */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Material</h3>
                <div className="flex flex-wrap gap-2">
                  {['All', ...MATERIALS].map(mat => (
                    <button
                      key={mat}
                      onClick={() => updateFilter('category', mat)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                        activeCategory === mat ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish Mobile */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Finish</h3>
                <div className="flex flex-wrap gap-2">
                  {['All', ...FINISHES].map(f => (
                    <button
                      key={f}
                      onClick={() => updateFilter('finish', f)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                        activeFinish === f ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsFilterOpen(false)}
              className="mt-8 w-full py-4 bg-slate-900 text-white font-bold rounded-2xl"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductListing;
