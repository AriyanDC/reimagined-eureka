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
    // 1. INITIALIZE STATE
    const [view, setView] = useState(() => {
        const path = window.location.pathname.replace('/', '');
        return path || localStorage.getItem('app_view') || 'home';
    });

    // Dark Mode State with LocalStorage Persistence
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('theme') === 'dark';
    });

    const [region, setRegion] = useState(REGIONS.TR);
    const [cart, setCart] = useState([]);
    const [isCartOpen, setCartOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);
    const [user, setUser] = useState(null);
    const [isAuthModalOpen, setAuthModalOpen] = useState(false);

    // 2. EFFECTS
    useEffect(() => {
        localStorage.setItem('app_view', view);
        const path = view === 'home' ? '/' : `/${view}`;
        if (window.location.pathname !== path) {
            window.history.pushState(null, '', path);
        }
    }, [view]);

    // Apply Dark Mode Persistence
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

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
                setView('home');
            }).catch((error) => console.error("Sign out error", error));
        } else {
            setAuthModalOpen(true);
        }
    };

    return (
        // Wrapper div to handle base styles for dark mode
        <div className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'dark bg-slate-900 text-slate-100' : 'bg-white text-slate-900'}`}>
            <Header
                region={region}
                setView={setView}
                user={user}
                cartCount={cart.length}
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
                onAuthClick={handleAuthClick}
                toggleConcierge={() => alert("Concierge opening...")}
                toggleCart={() => setCartOpen(true)}
                // Optional: Pass dark mode to header if it needs it
                darkMode={darkMode}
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
                        setRegion={setRegion}
                        // PASS DARK MODE PROPS HERE
                        darkMode={darkMode}
                        setDarkMode={setDarkMode}
                    />
                )}

                {view === 'cart' && <div className="p-20 text-center"><button onClick={()=>setCartOpen(true)} className="bg-teal-600 text-white px-6 py-2 rounded">Open Cart Drawer</button></div>}
            </main>

            <Footer region={region} />
        </div>
    );
};

export default App;