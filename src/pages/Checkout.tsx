import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';
import { Check, ArrowRight, Smartphone, Building, CreditCard, Truck } from 'lucide-react';

import { orderService } from '../services/dataService';

type Step = 'details' | 'payment' | 'done';

export default function Checkout() {
  const { items, total, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>('details');
  const [paymentMethod, setPaymentMethod] = useState<string>('COD');
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
    txnId: ''
  });

  if (items.length === 0 && step !== 'done') {
    navigate('/shop');
    return null;
  }

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      toast.error('GIRL, WE NEED YOUR DETAILS!');
      return;
    }
    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    const orderData = {
      customer: {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        notes: formData.notes
      },
      items: items.map(i => ({
        productId: i.id,
        name: i.name,
        price: i.price,
        qty: i.qty,
        image: i.image
      })),
      subtotal: total(),
      deliveryCharge: 80,
      total: total() + 80,
      paymentMethod,
      transactionId: formData.txnId
    };

    try {
      await orderService.createOrder(orderData);
      toast.success(`ORDER PLACED! FLEUR IS ON THE WAY.`);
      clearCart();
      setStep('done');
    } catch (error) {
      toast.error('SOMETHING WENT WRONG. TRY AGAIN.');
    }
  };

  return (
    <div className="bg-pink-50 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress */}
        <div className="flex items-center justify-center mb-20 gap-8">
           {[
             { id: 'details', label: 'Details' },
             { id: 'payment', label: 'Payment' },
             { id: 'done', label: 'Success' }
           ].map((s, idx) => (
             <div key={s.id} className="flex items-center gap-6">
                <div className={`w-12 h-12 border-2 flex items-center justify-center font-black transition-all ${step === s.id ? 'bg-pink-500 text-white border-pink-600 scale-110 shadow-hard' : 'bg-white text-pink-200 border-pink-100'}`}>
                   {idx + 1}
                </div>
                <span className={`uppercase text-[10px] tracking-[0.3em] font-black ${step === s.id ? 'text-pink-700' : 'text-pink-200'}`}>{s.label}</span>
                {idx < 2 && <div className="w-12 h-0.5 bg-pink-100" />}
             </div>
           ))}
        </div>

        {step === 'details' && (
          <div className="bg-white border-2 border-pink-200 p-8 md:p-16 shadow-[16px_16px_0px_0px_rgba(244,114,182,0.1)]">
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-12 text-pink-600 border-b-2 border-pink-100 pb-6">Shipping Info</h2>
            <form onSubmit={handleSubmitDetails} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-400">Recipient Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="border-2 border-pink-100 bg-pink-50/10 p-5 font-boxy font-bold focus:border-pink-400 transition-all outline-none" 
                    placeholder="JAMILA RAHMAN"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-400">Phone Number</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="border-2 border-pink-100 bg-pink-50/10 p-5 font-boxy font-bold focus:border-pink-400 transition-all outline-none" 
                    placeholder="017XXXXXXXX"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-400">Delivery Address</label>
                <textarea 
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="border-2 border-pink-100 bg-pink-50/10 p-5 font-boxy font-bold focus:border-pink-400 transition-all outline-none resize-none" 
                  placeholder="HOUSE, ROAD, AREA, CITY..."
                />
              </div>
              <button type="submit" className="btn-fleur w-full py-5 text-xl">Continue to Payment</button>
            </form>
          </div>
        )}

        {step === 'payment' && (
          <div className="bg-white border-2 border-pink-200 p-8 md:p-16 shadow-[16px_16px_0px_0px_rgba(244,114,182,0.1)]">
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-12 text-pink-600 border-b-2 border-pink-100 pb-6">Payment Method</h2>
            <div className="grid grid-cols-2 gap-6 mb-12">
              {[
                { id: 'COD', label: 'Cash on Delivery', Icon: Truck },
                { id: 'bKash', label: 'bKash', Icon: Smartphone },
                { id: 'Nagad', label: 'Nagad', Icon: Smartphone },
                { id: 'Bank', label: 'Bank Transfer', Icon: Building }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id)}
                  className={`border-2 p-8 flex flex-col items-center gap-4 transition-all
                    ${paymentMethod === m.id ? 'bg-pink-100 border-pink-500 text-pink-700 shadow-[6px_6px_0px_0px_rgba(244,114,182,0.3)]' : 'bg-white border-pink-100 text-pink-300 hover:border-pink-200 hover:bg-pink-50'}`}
                >
                  <m.Icon size={32} />
                  <span className="font-black uppercase text-[10px] tracking-widest">{m.label}</span>
                </button>
              ))}
            </div>

            {paymentMethod !== 'COD' && (
              <div className="bg-pink-50 border-2 border-pink-200 p-8 mb-12">
                <p className="font-black uppercase text-xs mb-4 text-pink-600 tracking-widest">Instructions</p>
                <p className="text-xs font-bold text-pink-700 leading-relaxed mb-6">
                  Please Send Money to <span className="text-pink-500 font-black">017XXXXXXXX</span> after that provide the Transaction ID below.
                </p>
                <input 
                  type="text" 
                  placeholder="TRANSACTION ID"
                  className="w-full bg-white border-2 border-pink-200 p-4 font-black font-boxy text-sm uppercase tracking-widest text-pink-700 focus:border-pink-500 outline-none"
                  value={formData.txnId}
                  onChange={(e) => setFormData({...formData, txnId: e.target.value})}
                />
              </div>
            )}

            <div className="border-t-2 border-pink-100 pt-10 flex justify-between items-center mb-10">
               <span className="text-2xl font-display font-black uppercase text-pink-400">Grand Total:</span>
               <span className="text-5xl font-display font-black text-pink-600 tracking-tighter">৳{total() + 80}</span>
            </div>

            <button onClick={handlePlaceOrder} className="btn-fleur w-full py-5 text-xl">Place Order Now</button>
            <button onClick={() => setStep('details')} className="w-full text-center mt-8 text-[10px] font-black uppercase tracking-widest text-pink-300 hover:text-pink-600 transition-all underline">Modify Details</button>
          </div>
        )}

        {step === 'done' && (
          <div className="bg-white border-2 border-pink-200 p-16 text-center shadow-[16px_16px_0px_0px_rgba(244,114,182,0.1)]">
            <div className="w-24 h-24 bg-pink-500 text-white border-4 border-white flex items-center justify-center mx-auto mb-10 shadow-[8px_8px_0px_0px_rgba(244,114,182,0.2)]">
               <Check size={48} />
            </div>
            <h2 className="text-5xl md:text-8xl font-display font-black uppercase mb-6 tracking-tighter text-pink-600">You're Awesome</h2>
            <p className="text-pink-400 font-boxy font-bold uppercase text-xs tracking-widest mb-12">Your editorial piece is being prepared for shipment.</p>
            <Link to="/" className="btn-fleur inline-flex px-16 h-16">Return Home</Link>
          </div>
        )}
      </div>
    </div>
  );
}
