import { Link, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Package, Settings, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminLayout() {
  const navigate = useNavigate();

  // Simple auth check simulation
  const handleLogout = () => {
    toast.success('LOGGED OUT. STAY BOLD.');
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-pink-bg overflow-hidden font-body">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white p-6 hidden md:flex flex-col border-r-2 border-black">
        <Link to="/admin" className="text-4xl font-display font-black italic text-pink-hot mb-12">
          fleur <span className="text-[10px] uppercase font-black not-italic text-white">Admin</span>
        </Link>
        <nav className="flex flex-col gap-4">
          <Link to="/admin" className="flex items-center gap-3 p-3 bg-pink-hot text-black font-black uppercase text-xs tracking-widest border-2 border-black shadow-hard">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link to="/admin/products" className="flex items-center gap-3 p-3 hover:bg-pink-hot hover:text-black transition-all font-black uppercase text-xs tracking-widest border border-transparent hover:border-black hover:shadow-hard">
            <Package size={18} /> Products
          </Link>
          <Link to="/admin/orders" className="flex items-center gap-3 p-3 hover:bg-pink-hot hover:text-black transition-all font-black uppercase text-xs tracking-widest border border-transparent hover:border-black hover:shadow-hard">
            <ShoppingBag size={18} /> Orders
          </Link>
          <Link to="/admin/settings" className="flex items-center gap-3 p-3 hover:bg-pink-hot hover:text-black transition-all font-black uppercase text-xs tracking-widest border border-transparent hover:border-black hover:shadow-hard">
            <Settings size={18} /> Settings
          </Link>
        </nav>
        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 p-3 text-pink-hot font-black uppercase text-xs tracking-widest hover:bg-pink-hot hover:text-black transition-all"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Content */}
      <main className="flex-grow p-8">
        <Outlet />
      </main>
    </div>
  );
}
