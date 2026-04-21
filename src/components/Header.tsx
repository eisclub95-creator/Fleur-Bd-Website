import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Catalogue', to: '/shop' },
  { label: 'Trending', to: '/shop?sort=trending' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'Admin', to: '/admin' },
];

export default function Header() {
  const cartCount = useCartStore((state) => state.count());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <nav className="glass-header h-16 px-4 md:px-10 flex items-center justify-between border-black">
        {/* Logo & Desktop Nav */}
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-display font-black text-black tracking-tighter uppercase">
            fleur
          </Link>
          
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link 
                key={link.to} 
                to={link.to} 
                className={`nav-link text-[9px] px-3 ${location.pathname === link.to ? 'nav-link-active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Link to="/wishlist" className="p-1.5 text-black hover:text-pink-hot transition-all relative">
              <Heart size={18} />
            </Link>
            <Link to="/cart" className="p-1.5 text-black hover:text-pink-hot transition-all relative">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-hot text-white text-[7px] font-black w-4 h-4 flex items-center justify-center border border-black">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/admin" className="hidden sm:flex ml-4 py-1.5 bg-black text-white hover:bg-pink-hot transition-all uppercase text-[8px] font-black tracking-widest px-4 border border-black">
               Admin
            </Link>
          </div>
          
          <button 
            className="lg:hidden p-1.5 text-black border border-black"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white border-r-4 border-black-fleur shadow-2xl flex flex-col p-8 animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center mb-12">
              <span className="text-3xl font-display font-black text-black-fleur uppercase tracking-tight">fleur</span>
              <button 
                onClick={() => setIsMenuOpen(false)} 
                className="p-2 border-2 border-black-fleur hover:bg-black-fleur hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-grow flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.to}
                  to={link.to} 
                  onClick={() => setIsMenuOpen(false)} 
                  className="p-4 border-2 border-black-fleur text-xl font-boxy font-black uppercase tracking-widest hover:bg-pink-100 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="text-center p-6 border-2 border-black-fleur bg-pink-50 mt-auto">
               <p className="text-xs font-black text-black-fleur uppercase tracking-[0.2em]">BDT PRICING APPLIED</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
