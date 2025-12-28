
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import PhotoGifts from './pages/PhotoGifts';
import CalendarDetails from './pages/CalendarDetails';
import StandardPrints from './pages/StandardPrints';
import Checkout from './pages/Checkout';
import Wallet from './pages/Wallet';
import { REGIONS } from './data/constants';

const App = () => {
  const [view, setView] = useState('home');
  const [region, setRegion] = useState(REGIONS.TR);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [user, setUser] = useState(null);

  const addToCart = (item) => { 
      setCart([...cart, { ...item, qty: 1 }]); 
      setCartOpen(true); 
  };

  const handleAuth = () => {
      setUser({ name: "Demo User", id: 123 });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 flex flex-col">
      <Header 
        region={region} 
        setRegion={setRegion} 
        setView={setView} 
        user={user}
        cartCount={cart.length} 
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        onAuthClick={handleAuth}
        toggleConcierge={() => alert("Concierge opening...")}
        toggleCart={() => setCartOpen(true)}
      />
      
      <CartDrawer isOpen={isCartOpen} onClose={() => setCartOpen(false)} cart={cart} region={region} />
      
      <main className="flex-1">
        {view === 'home' && <Home region={region} setView={setView} />}
        {view === 'photo_gifts' && <PhotoGifts region={region} setView={setView} />}
        {view === 'calendar_details' && <CalendarDetails region={region} setView={setView} onAddToCart={addToCart} />}
        {view === 'standard_prints' && <StandardPrints region={region} onAddToCart={addToCart} />}
        
        {/* New Pages */}
        {view === 'checkout_address' && <Checkout region={region} cart={cart} setView={setView} />}
        {view === 'wallet' && <Wallet region={region} />}
        
        {view === 'cart' && <div className="p-20 text-center"><button onClick={()=>setCartOpen(true)} className="bg-teal-600 text-white px-6 py-2 rounded">Open Cart Drawer</button></div>}
      </main>

      <Footer region={region} />
    </div>
  );
};

export default App;