/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Footer from './components/Footer';
import AnnouncementBar from './components/AnnouncementBar';

// Lazy load pages for better performance
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminLayout from './components/AdminLayout';
import Dashboard from './pages/Dashboard';
import AdminProducts from './pages/AdminProducts';
import Wishlist from './pages/Wishlist';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-pink-100">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Shop />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/old-home" element={<Home />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/admin" element={<AdminLayout />}>
               <Route index element={<Dashboard />} />
               <Route path="products" element={<AdminProducts />} />
            </Route>
          </Routes>
        </main>
        <Footer />
        
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: '0px',
              border: '2px solid #1c1917',
              fontFamily: 'Space Grotesk',
              fontWeight: '700',
              fontSize: '12px',
              padding: '12px 24px',
              background: '#ffffff',
              color: '#1c1917',
              boxShadow: '4px 4px 0px 0px rgba(0,0,0,0.1)'
            },
          }}
        />
      </div>
    </Router>
  );
}
