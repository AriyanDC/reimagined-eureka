import React, { useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { app } from './firebaseconf.js';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';

// Pages
import Home from './pages/Home';
import PhotoGifts from './pages/PhotoGifts';
import CalendarDetails from './pages/CalendarDetails';
import StandardPrints from './pages/StandardPrints';
import Checkout from './pages/Checkout';
import Wallet from './pages/Wallet';
import { REGIONS } from './data/constants';

const App = () => {
    // 1. INITIALIZE STATE FROM CACHE OR URL
    // This runs once when the app loads. It checks the URL first, then LocalStorage.
    const [view, setView] = useState(() => {
        const path = window.location.pathname.replace('/', '');
        return path || localStorage.getItem('app_view') || 'home';
    });

    const [region, setRegion] = useState(REGIONS.TR);
    const [cart, setCart] = useState([]);
    const [isCartOpen, setCartOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);
    const [user, setUser] = useState(null);
    const [isAuthModalOpen, setAuthModalOpen] = useState(false);

    // 2. SAVE TO CACHE ON CHANGE
    // Whenever 'view' changes, save it to LocalStorage
    useEffect(() => {
        localStorage.setItem('app_view', view);

        // Optional: Update the browser URL (visual only, doesn't reload)
        const path = view === 'home' ? '/' : `/${view}`;
        if (window.location.pathname !== path) {
            window.history.pushState(null, '', path);
        }
    }, [view]);

    // Auth Listener
    useEffect(() => {
        const auth = getAuth(app);
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const addToCart = (item) => {
        setCart([...cart, { ...item, qty: 1 }]);
        setCartOpen(true);
    };

    const handleAuthClick = () => {
        if (user) {
            const auth = getAuth(app);
            signOut(auth).then(() => {
                setUser(null);
                setView('home'); // Redirect to home on logout
            }).catch((error) => console.error("Sign out error", error));
        } else {
            setAuthModalOpen(true);
        }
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
                onAuthClick={handleAuthClick}
                toggleConcierge={() => alert("Concierge opening...")}
                toggleCart={() => setCartOpen(true)}
            />

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setAuthModalOpen(false)}
                setUser={setUser}
            />

            <CartDrawer isOpen={isCartOpen} onClose={() => setCartOpen(false)} cart={cart} region={region} />

            <main className="flex-1">
                {view === 'home' && <Home region={region} setView={setView} />}
                {view === 'photo_gifts' && <PhotoGifts region={region} setView={setView} />}
                {view === 'calendar_details' && <CalendarDetails region={region} setView={setView} onAddToCart={addToCart} />}
                {view === 'standard_prints' && <StandardPrints region={region} onAddToCart={addToCart} />}
                {view === 'checkout_address' && <Checkout region={region} cart={cart} setView={setView} />}

                {view === 'wallet' && (
                    <Wallet
                        region={region}
                        user={user}
                        setView={setView}
                    />
                )}

                {view === 'cart' && <div className="p-20 text-center"><button onClick={()=>setCartOpen(true)} className="bg-teal-600 text-white px-6 py-2 rounded">Open Cart Drawer</button></div>}
            </main>

            <Footer region={region} />
        </div>
    );
};

export default App;