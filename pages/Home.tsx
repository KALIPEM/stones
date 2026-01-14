
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, Settings } from 'lucide-react';
import { PRODUCTS, MATERIALS } from '../constants';

const Hero = () => (
  <section className="relative h-[85vh] flex items-center overflow-hidden bg-slate-900">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://picsum.photos/seed/stonehero/1920/1080" 
        alt="Stone Background" 
        className="w-full h-full object-cover opacity-50 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent"></div>
    </div>
    
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-2xl">
        <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/20">
          Since 2008 • Luxury Standards
        </span>
        <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
          Premium Marble & Tiles That <span className="text-slate-400">Transform</span> Your Space
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-light">
          Explore imported & Indian collections for flooring, wall cladding, bathrooms, kitchens, and luxury interiors.
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Link to="/products" className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition-all flex items-center justify-center">
            Browse Catalogue <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
          <Link to="/contact" className="px-8 py-4 border border-white/30 backdrop-blur-sm text-white rounded-full font-bold hover:bg-white/10 transition-all text-center">
            Request a Quote
          </Link>
        </div>
      </div>
    </div>
  </section>
);

const Features = () => {
  const features = [
    { icon: <Shield className="w-6 h-6" />, title: 'Quality Assured', desc: 'Handpicked slabs from Italy, Turkey, and top Indian quarries.' },
    { icon: <Settings className="w-6 h-6" />, title: 'Precision Cutting', desc: 'State-of-the-art Italian machinery for exact dimensions.' },
    { icon: <Truck className="w-6 h-6" />, title: 'Safe Logistics', desc: 'Specialized crating and delivery across the nation.' },
    { icon: <Star className="w-6 h-6" />, title: 'Expert Guidance', desc: 'Over 15 years of helping architects find the perfect match.' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="bg-slate-50 w-12 h-12 rounded-2xl flex items-center justify-center text-slate-900 mb-6 mx-auto md:mx-0 border border-slate-100">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CategoriesGrid = () => (
  <section className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Collections</h2>
          <p className="text-slate-500">Curated materials for every aesthetic and functional need.</p>
        </div>
        <Link to="/products" className="hidden md:flex items-center text-slate-900 font-bold group">
          View All <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MATERIALS.slice(0, 3).map((mat, i) => (
          <Link to={`/products?category=${mat}`} key={mat} className="group relative h-80 overflow-hidden rounded-3xl">
            <img 
              src={`https://picsum.photos/seed/${mat}/800/800`} 
              alt={mat} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <h3 className="text-2xl font-bold text-white mb-2">{mat}</h3>
              <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity">Explore {mat} Range &rarr;</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const Home = () => {
  return (
    <div>
      <Hero />
      <Features />
      <CategoriesGrid />
      
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16 italic text-slate-400">"Quality is the only stone that endures."</h2>
          
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white flex flex-col md:flex-row items-center justify-between">
            <div className="max-w-xl text-center md:text-left mb-10 md:mb-0">
              <h2 className="text-4xl font-bold mb-6">Experience the textures in person.</h2>
              <p className="text-slate-400 text-lg mb-8">Visit our 20,000 sq.ft. showroom to see full slabs and layout simulations.</p>
              <Link to="/contact" className="inline-block px-10 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition-all">
                Book a Private Tour
              </Link>
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="grid grid-cols-2 gap-4">
                <div className="w-32 h-32 rounded-3xl bg-slate-800 border border-slate-700"></div>
                <div className="w-32 h-32 rounded-3xl bg-slate-800 mt-8 border border-slate-700"></div>
                <div className="w-32 h-32 rounded-3xl bg-slate-800 -mt-8 border border-slate-700"></div>
                <div className="w-32 h-32 rounded-3xl bg-slate-800 border border-slate-700"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
