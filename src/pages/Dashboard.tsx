import { useState, useEffect } from 'react';
import { ShoppingBag, DollarSign, Package, TrendingUp } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    revenue: 0,
    conversion: '0.0%'
  });

  useEffect(() => {
    const fetchStats = async () => {
      const prodSnap = await getDocs(collection(db, 'products'));
      const orderSnap = await getDocs(collection(db, 'orders'));
      
      let rev = 0;
      orderSnap.docs.forEach(doc => {
        rev += doc.data().total || 0;
      });

      setStats({
        products: prodSnap.size,
        orders: orderSnap.size,
        revenue: rev,
        conversion: 'N/A'
      });
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div className="mb-12">
        <span className="text-pink-hot font-black uppercase text-xs tracking-[0.3em] block mb-2">Backstage</span>
        <h1 className="text-5xl font-display uppercase tracking-tight">Dashboard Overview</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {[
          { label: 'Total Revenue', count: `৳${stats.revenue.toLocaleString()}`, icon: DollarSign, color: 'bg-pink-hot' },
          { label: 'Total Orders', count: stats.orders.toString(), icon: ShoppingBag, color: 'bg-white' },
          { label: 'Products', count: stats.products.toString(), icon: Package, color: 'bg-white' },
          { label: 'Conversion', count: stats.conversion, icon: TrendingUp, color: 'bg-white' }
        ].map(stat => (
          <div key={stat.label} className={`${stat.color} border-2 border-black p-6 shadow-hard flex items-center justify-between`}>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-2xl font-black">{stat.count}</h3>
            </div>
            <div className="p-3 bg-black text-white border border-white">
              <stat.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder for Recent Orders */}
      <div className="bg-white border-2 border-black shadow-hard p-8">
         <h2 className="text-2xl font-display uppercase mb-8 border-b border-black pb-4">Recent Activity</h2>
         <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between py-4 border-b border-black/10 last:border-0 uppercase text-[10px] font-black tracking-widest">
                 <span>Order #FLEUR-20250421-{i}284</span>
                 <span className="text-pink-mid">৳1,420</span>
                 <span className="bg-pink-bg px-2 py-1">Pending</span>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
