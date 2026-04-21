import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-pink-100 text-pink-700 py-20 px-4 border-t-8 border-pink-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        {/* Brand */}
        <div className="flex flex-col gap-8">
          <Link to="/" className="text-6xl font-display font-black text-pink-500 tracking-tighter uppercase">fleur</Link>
          <div className="h-1 w-12 bg-pink-300" />
          <p className="text-pink-600 font-boxy font-bold text-xs uppercase tracking-widest leading-relaxed">
            A symphony of budget-friendly elegance. Based in Dhaka, shipping editorial-grade accessories worldwide.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, idx) => (
              <a key={idx} href="#" className="w-12 h-12 border-2 border-pink-300 flex items-center justify-center text-pink-400 hover:bg-pink-300 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(244,114,182,0.1)] hover:translate-x-[-2px] hover:translate-y-[-2px]">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-pink-400 font-boxy font-black uppercase tracking-[0.3em] text-[10px] mb-10">Categories</h4>
          <ul className="flex flex-col gap-4">
            {['Jewelry', 'Bangles', 'Fashion', 'Nails', 'New Arrivals'].map(link => (
              <li key={link}>
                <Link to="/shop" className="text-xs font-boxy font-bold text-pink-700 hover:text-pink-500 transition-colors uppercase tracking-widest">{link}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-pink-400 font-boxy font-black uppercase tracking-[0.3em] text-[10px] mb-10">Client Care</h4>
          <ul className="flex flex-col gap-4">
            {['Track Order', 'Shipping Policy', 'Returns', 'Size Guide', 'Contact Us'].map(link => (
              <li key={link}>
                <Link to="/help" className="text-xs font-boxy font-bold text-pink-700 hover:text-pink-500 transition-colors uppercase tracking-widest">{link}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-pink-400 font-boxy font-black uppercase tracking-[0.3em] text-[10px] mb-10">THE INSIDER</h4>
          <p className="text-[10px] text-pink-500 mb-8 font-boxy font-bold uppercase tracking-widest leading-relaxed">Join for early access to drops & editorial extraction tips.</p>
          <div className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDR" 
              className="bg-white border-2 border-pink-200 p-4 text-xs font-boxy font-bold focus:outline-none focus:border-pink-400 transition-all placeholder:text-pink-200 uppercase tracking-widest" 
            />
            <button className="btn-fleur w-full py-4 bg-pink-400 text-white hover:bg-black-fleur shadow-none border-pink-300">JOIN FLEUR</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-10 border-t-2 border-pink-200 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-[10px] uppercase tracking-[0.4em] font-boxy font-black text-pink-300 text-center md:text-left">
          © 2026 FLEUR BD. DEFINING ELEGANCE THROUGH PASTEL PRECISION.
        </p>
        <div className="flex gap-4 opacity-50">
           {['COD', 'bKash', 'Nagad', 'UPAY'].map(p => (
             <span key={p} className="border-2 border-pink-200 text-pink-400 px-3 py-1.5 text-[9px] font-boxy font-black tracking-[0.2em]">{p}</span>
           ))}
        </div>
      </div>
    </footer>
  );
}
