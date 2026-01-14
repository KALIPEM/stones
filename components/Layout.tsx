
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare, MapPin, Instagram, Facebook } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Projects', path: '/projects' },
    { name: 'Applications', path: '/applications' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold tracking-tighter text-slate-900">STONE<span className="text-slate-400">SPACE</span></span>
            </Link>
          </div>
          
          <div className="hidden md:ml-6 md:flex md:space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  location.pathname === link.path
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="ml-4 px-6 py-2.5 bg-slate-900 text-white rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm">
              Get a Quote
            </Link>
          </div>

          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100">
          <div className="pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`${
                  location.pathname === link.path
                    ? 'bg-slate-50 border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-500 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-700'
                } block pl-3 pr-4 py-3 border-l-4 text-base font-medium`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <span className="text-2xl font-bold tracking-tighter text-white mb-6 block">STONE<span className="text-slate-400">SPACE</span></span>
          <p className="text-sm leading-relaxed mb-6">
            Premium importers and distributors of luxury marble, granite, and high-quality vitrified tiles. Transforming spaces since 2008.
          </p>
          <div className="flex space-x-4">
            <Instagram className="w-5 h-5 hover:text-white cursor-pointer" />
            <Facebook className="w-5 h-5 hover:text-white cursor-pointer" />
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/products" className="hover:text-white">Product Catalogue</Link></li>
            <li><Link to="/projects" className="hover:text-white">Installation Gallery</Link></li>
            <li><Link to="/applications" className="hover:text-white">Browse by Application</Link></li>
            <li><Link to="/about" className="hover:text-white">Our Story</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-6">Support</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/contact" className="hover:text-white">Request a Quote</Link></li>
            <li><Link to="/contact" className="hover:text-white">Book Showroom Visit</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms & Privacy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-6">Find Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start">
              <MapPin className="w-4 h-4 mr-3 mt-1 text-slate-400" />
              <span>123 Stone Avenue, Marble District,<br />Interior City, 560001</span>
            </li>
            <li className="flex items-center">
              <Phone className="w-4 h-4 mr-3 text-slate-400" />
              <span>+1 (234) 567-8900</span>
            </li>
            <li className="flex items-center">
              <MessageSquare className="w-4 h-4 mr-3 text-slate-400" />
              <span>WhatsApp: +1 987 654 3210</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 text-center text-xs">
        &copy; {new Date().getFullYear()} StoneSpace Showroom. All rights reserved.
      </div>
    </div>
  </footer>
);

const StickyMobileBar = () => (
  <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 flex h-16 shadow-2xl">
    <a href="tel:+12345678900" className="flex-1 flex flex-col items-center justify-center text-slate-600 hover:text-slate-900">
      <Phone className="h-5 w-5 mb-1" />
      <span className="text-[10px] uppercase font-bold tracking-widest">Call</span>
    </a>
    <a href="https://wa.me/19876543210" className="flex-1 flex flex-col items-center justify-center bg-green-600 text-white hover:bg-green-700">
      <MessageSquare className="h-5 w-5 mb-1" />
      <span className="text-[10px] uppercase font-bold tracking-widest">WhatsApp</span>
    </a>
    <Link to="/contact" className="flex-1 flex flex-col items-center justify-center text-slate-600 hover:text-slate-900 border-l border-slate-100">
      <span className="text-[10px] uppercase font-bold tracking-widest">Get Quote</span>
    </Link>
  </div>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <StickyMobileBar />
      <a 
        href="https://wa.me/19876543210" 
        className="hidden md:flex fixed bottom-8 right-8 bg-green-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 items-center justify-center"
      >
        <MessageSquare className="w-6 h-6" />
      </a>
    </div>
  );
};

export default Layout;
