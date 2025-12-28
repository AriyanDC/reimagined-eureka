# PixelBridge V11 Final Fix (Headers, Data, Pages)
$ErrorActionPreference = "Stop"

Write-Host "🚀 Applying Final Fix for PixelBridge V11..." -ForegroundColor Cyan

$files = @{}

# 1. UPDATE CONSTANTS (Data Source)
$files["src/data/constants.js"] = @'
export const REGIONS = {
  TR: { code: "TR", name: "Türkiye", currency: "TRY", symbol: "₺", rate: 34.0, lang: "tr" },
  GLOBAL: { code: "US", name: "Global (USA)", currency: "USD", symbol: "$", rate: 1.0, lang: "en" }
};

export const TRANSLATIONS = {
  en: {
    nav: { brand: "PixelBridge", search: "Search products...", projects: "Projects", photos: "Photos", help: "Help", cart: "Cart", login: "Log In", join: "Join", hi: "Hi," },
    menu: { holiday: "Holiday", prints: "Prints", cards: "Cards", books: "Photo Books", canvas: "Canvas", decor: "Home Décor", calendars: "Calendars", gifts: "Gifts", mugs: "Mugs", deals: "Deals" },
    
    // MEGA MENU DATA (Vital for Header)
    mega: { standard: "Standard Prints", large: "Large Prints", promoTitle: "Prints with wood stand", promoBtn: "Browse all", items: { s4x4: "4x4", s4x6: "4x6", s5x7: "5x7", s8x8: "8x8", wallet: "Wallet Prints", l11x14: "11x14", l12x12: "12x12", l16x20: "16x20" }, badges: { new: "New", best: "Best Seller" } },
    
    calendar: { title: "Wall Calendar", make: "Make This Calendar", size: "Size", paper: "Paper Type", desc: "Personalize your year with a custom wall calendar.", details: "Product Details", shipping: "Shipping & Returns", reviews: "Reviews" },
    gifts: { heroTitle: "Gifts That Mean More", heroDesc: "Turn your favorite moments into unforgettable personalized gifts.", shopAll: "Shop All Gifts", categories: "Categories", trending: "Trending Now", byPrice: "Shop by Price", under25: "Under $25", under50: "Under $50", premium: "Premium Gifts" },
    home: { howItWorks: "How It Works", step1: "Upload", step1Desc: "Directly from your device.", step2: "Customize", step2Desc: "Use our AI tools.", step3: "Deliver", step3Desc: "To your doorstep.", bestsellers: "Bestsellers", heroTitle: "Memories, Printed.", heroDesc: "Global quality printing services.", start: "Get Started" },
    cart: { title: "Your Cart", empty: "Your cart is empty.", checkout: "Checkout", total: "Total", remove: "Remove" },
    footer: { about: "About Us", careers: "Careers", blog: "Blog", help: "Help Center", shipping: "Shipping", returns: "Returns", contact: "Contact Us", rights: "All rights reserved." },
    checkout: {
      title: "Checkout",
      steps: { shipping: "Shipping", payment: "Payment", review: "Review" },
      shippingHeader: "Shipping Address",
      paymentHeader: "Payment Method",
      summary: "Order Summary",
      placeOrder: "Place Order",
      labels: { fn: "First Name", ln: "Last Name", addr: "Address", city: "City", zip: "Zip Code", card: "Card Number", exp: "Expiry", cvv: "CVV" },
      methods: { card: "Credit/Debit Card", wallet: "PixelBridge Wallet" }
    },
    wallet: {
      title: "My Wallet",
      balance: "Available Balance",
      topUp: "Top Up",
      history: "Transaction History",
      deposit: "Deposit",
      withdraw: "Withdraw",
      trans: { dep: "Deposit", pur: "Purchase", ref: "Refund" }
    }
  },
  tr: {
    nav: { brand: "PixelBridge", search: "Ürün ara...", projects: "Projeler", photos: "Fotoğraflar", help: "Yardım", cart: "Sepet", login: "Giriş", join: "Katıl", hi: "Merhaba," },
    menu: { holiday: "Tatil", prints: "Baskı", cards: "Kartlar", books: "Fotokitap", canvas: "Kanvas", decor: "Dekorasyon", calendars: "Takvim", gifts: "Hediyelik", mugs: "Kupalar", deals: "Fırsatlar" },
    
    // MEGA MENU DATA (Vital for Header)
    mega: { standard: "Standart Baskı", large: "Büyük Baskı", promoTitle: "Ahşap standlı baskılar", promoBtn: "Hepsini gör", items: { s4x4: "10x10 cm", s4x6: "10x15 cm", s5x7: "13x18 cm", s8x8: "20x20 cm", wallet: "Cüzdan Boyu", l11x14: "28x35 cm", l12x12: "30x30 cm", l16x20: "40x50 cm" }, badges: { new: "Yeni", best: "Çok Satan" } },
    
    calendar: { title: "Duvar Takvimi", make: "Takvimi Oluştur", size: "Boyut", paper: "Kağıt Türü", desc: "Yılınızı özel bir duvar takvimi ile kişiselleştirin.", details: "Ürün Detayları", shipping: "Kargo ve İade", reviews: "Değerlendirmeler" },
    gifts: { heroTitle: "Daha Anlamlı Hediyeler", heroDesc: "En sevdiğiniz anları unutulmaz kişisel hediyelere dönüştürün.", shopAll: "Tüm Hediyeler", categories: "Kategoriler", trending: "Trendler", byPrice: "Fiyata Göre Alışveriş", under25: "500₺ Altı", under50: "1000₺ Altı", premium: "Premium Hediyeler" },
    home: { howItWorks: "Nasıl Çalışır?", step1: "Yükle", step1Desc: "Cihazınızdan direkt.", step2: "Özelleştir", step2Desc: "AI araçlarıyla.", step3: "Teslimat", step3Desc: "Kapınıza gelsin.", bestsellers: "Çok Satanlar", heroTitle: "Anılar, Basılı.", heroDesc: "Global kalitede baskı hizmetleri.", start: "Başla" },
    cart: { title: "Sepetiniz", empty: "Sepet boş.", checkout: "Ödeme Yap", total: "Toplam", remove: "Sil" },
    footer: { about: "Hakkımızda", careers: "Kariyer", blog: "Blog", help: "Yardım", shipping: "Kargo", returns: "İade", contact: "İletişim", rights: "Tüm hakları saklıdır." },
    checkout: {
      title: "Ödeme Sayfası",
      steps: { shipping: "Teslimat", payment: "Ödeme", review: "Onay" },
      shippingHeader: "Teslimat Adresi",
      paymentHeader: "Ödeme Yöntemi",
      summary: "Sipariş Özeti",
      placeOrder: "Siparişi Tamamla",
      labels: { fn: "Ad", ln: "Soyad", addr: "Adres", city: "Şehir", zip: "Posta Kodu", card: "Kart Numarası", exp: "SKT", cvv: "CVV" },
      methods: { card: "Kredi/Banka Kartı", wallet: "PixelBridge Cüzdan" }
    },
    wallet: {
      title: "Cüzdanım",
      balance: "Kullanılabilir Bakiye",
      topUp: "Bakiye Yükle",
      history: "İşlem Geçmişi",
      deposit: "Yatır",
      withdraw: "Çek",
      trans: { dep: "Yatırma", pur: "Satın Alma", ref: "İade" }
    }
  }
};

export const SERVICES = [
  { id: "p1", type: "physical", title_en: "Premium Photo Book", title_tr: "Premium Fotoğraf Kitabı", priceUSD: 25, category: "Print", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80" },
  { id: "p2", type: "physical", title_en: "Canvas Wall Art", title_tr: "Kanvas Duvar Tablosu", priceUSD: 40, category: "Decor", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&q=80" },
  { id: "p3", type: "physical", title_en: "Retro Prints", title_tr: "Retro Baskı", priceUSD: 10, category: "Print", image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=400&q=80" },
  { id: "c1", type: "physical", title_en: "Wall Calendar", title_tr: "Duvar Takvimi", priceUSD: 19.99, category: "Gifts", image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=400&q=80" },
];

export const GIFT_CATEGORIES = [
    { id: "mug", title_en: "Mugs & Drinkware", title_tr: "Kupa & Bardak", img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300", start: 9.99 },
    { id: "blanket", title_en: "Blankets & Pillows", title_tr: "Battaniye & Yastık", img: "https://images.unsplash.com/photo-1580301762395-9c64265e9674?w=300", start: 29.99 },
    { id: "puzzle", title_en: "Puzzles & Games", title_tr: "Puzzle & Oyun", img: "https://images.unsplash.com/photo-1588611370215-662580556209?w=300", start: 19.99 },
    { id: "decor", title_en: "Home Decor", title_tr: "Ev Dekorasyon", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=300", start: 34.99 },
    { id: "office", title_en: "Office & Stationery", title_tr: "Ofis & Kırtasiye", img: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=300", start: 14.99 },
    { id: "apparel", title_en: "Apparel", title_tr: "Giyim", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300", start: 24.99 }
];
'@

# 2. UPDATE HEADER.JSX (Fixing the Crash Source)
$files["src/components/Header.jsx"] = @'
import React from 'react';
import { Camera, Search, ShoppingCart, Calendar, Clock, User, HelpCircle, ChevronRight } from 'lucide-react';
import { REGIONS, TRANSLATIONS } from '../data/constants';

const Header = ({ region, setRegion, setView, user, cartCount, activeMenu, setActiveMenu, onAuthClick, toggleConcierge, toggleCart }) => {
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'];
    
    // Safety check to prevent crashing if mega menu data is missing during reload
    const mega = t.mega || { standard: "Prints", items: {}, badges: {} };

    return (
        <header className="bg-white border-b sticky top-0 z-50">
            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
                <div onClick={() => setView('home')} className="flex items-center cursor-pointer gap-2 group">
                    <Camera className="h-8 w-8 text-teal-600 group-hover:text-teal-700 transition" />
                    <span className="text-2xl font-bold tracking-tight">Pixel<span className="text-teal-600">Bridge</span></span>
                </div>
                
                <div className="hidden md:flex flex-1 max-w-xl relative mx-4">
                    <input type="text" placeholder={t.nav.search} className="w-full bg-slate-100 rounded-full py-2 pl-4 pr-10 outline-none focus:ring-2 focus:ring-teal-500" />
                    <Search className="absolute right-3 top-2.5 text-slate-400 w-5 h-5" />
                </div>

                <div className="flex items-center gap-4">
                    {/* Region Switcher */}
                    <div className="hidden lg:flex bg-slate-100 rounded-full p-1">
                        {Object.values(REGIONS).map(r => (
                            <button key={r.code} onClick={() => setRegion(r)} className={`px-3 py-1 text-xs font-bold rounded-full transition ${region.code === r.code ? 'bg-white shadow text-teal-700' : 'text-slate-500'}`}>{r.code}</button>
                        ))}
                    </div>

                    {/* Auth */}
                    {user ? (
                        <div className="flex items-center space-x-1 cursor-pointer" onClick={() => setView('wallet')}>
                            <User className="w-5 h-5 text-teal-700" />
                            <span className="text-xs font-bold text-slate-700">{t.nav.hi} {user.name.split(" ")[0]}</span>
                        </div>
                    ) : (
                        <button onClick={onAuthClick} className="text-sm font-bold text-slate-700 hover:text-teal-600">{t.nav.login}</button>
                    )}

                    <button onClick={toggleConcierge}><HelpCircle className="w-6 h-6 text-slate-500 hover:text-teal-600" /></button>

                    <button onClick={toggleCart} className="relative p-2 hover:bg-slate-100 rounded-full">
                        <ShoppingCart className="w-6 h-6 text-slate-700" />
                        {cartCount > 0 && <span className="absolute top-0 right-0 bg-teal-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>}
                    </button>
                </div>
            </div>
            
            {/* Nav Menu */}
            <div className="border-t">
                <div className="max-w-7xl mx-auto px-4 flex gap-6 overflow-x-auto no-scrollbar" onMouseLeave={() => setActiveMenu(null)}>
                    <NavBtn id="prints" label={t.menu.prints} action={() => setView('standard_prints')} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                    <NavBtn id="gifts" label={t.menu.gifts} action={() => setView('photo_gifts')} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                    <NavBtn id="calendars" label={t.menu.calendars} action={() => setView('calendar_details')} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                    <NavBtn id="deals" label={t.menu.deals} color="text-red-600" action={() => {}} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                </div>
            </div>

            {/* Mega Menu: Prints */}
            {activeMenu === 'prints' && (
                <div className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl z-40 animate-in fade-in slide-in-from-top-2" onMouseEnter={() => setActiveMenu('prints')} onMouseLeave={() => setActiveMenu(null)}>
                    <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-4 gap-8">
                        <div>
                            <h4 className="font-bold text-slate-900 mb-4">{mega.standard}</h4>
                            <ul className="space-y-2 text-sm text-slate-600">
                                {['s4x4','s4x6','s5x7','s8x8','wallet'].map(k => <li key={k} className="hover:text-teal-600 cursor-pointer">{mega.items[k]}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 mb-4">{mega.large}</h4>
                            <ul className="space-y-2 text-sm text-slate-600">
                                {['l11x14','l12x12','l16x20'].map(k => <li key={k} className="hover:text-teal-600 cursor-pointer">{mega.items[k]}</li>)}
                            </ul>
                        </div>
                        <div className="col-span-2 bg-slate-50 rounded-xl p-6 flex items-center justify-between">
                            <div>
                                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded mb-2 inline-block">{mega.badges.new}</span>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">{mega.promoTitle}</h3>
                                <button className="text-teal-600 font-bold text-sm hover:underline flex items-center">{mega.promoBtn} <ChevronRight size={16}/></button>
                            </div>
                            <img src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=200" className="w-32 h-32 object-cover rounded-lg shadow-md rotate-3" />
                        </div>
                    </div>
                </div>
            )}

            {/* Mega Menu: Calendars (Simplified) */}
            {activeMenu === 'calendars' && (
                <div className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl z-40 animate-in fade-in slide-in-from-top-2" onMouseEnter={() => setActiveMenu('calendars')} onMouseLeave={() => setActiveMenu(null)}>
                    <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <MegaItem icon={Calendar} title="Wall Calendars" desc="Customize your year." action={() => { setView('calendar_details'); setActiveMenu(null); }} />
                        <MegaItem icon={Clock} title="Desk Calendars" desc="Coming soon." opacity="opacity-60" />
                    </div>
                </div>
            )}
        </header>
    );
};

const NavBtn = ({ id, label, action, activeMenu, setActiveMenu, color }) => (
    <button 
        onMouseEnter={() => setActiveMenu(id)}
        onClick={() => { action(); setActiveMenu(null); }}
        className={`py-3 text-sm font-bold border-b-4 border-transparent hover:text-teal-600 hover:border-teal-500 transition ${activeMenu === id ? 'text-teal-700 border-teal-500' : 'text-slate-700'} ${color || ''}`}
    >
        {label}
    </button>
);

const MegaItem = ({ icon: Icon, title, desc, action, opacity = "" }) => (
    <div onClick={action} className={`flex items-start gap-4 p-4 hover:bg-slate-50 rounded-xl cursor-pointer ${opacity}`}>
        <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center text-teal-600"><Icon /></div>
        <div><h4 className="font-bold text-slate-900">{title}</h4><p className="text-sm text-slate-500">{desc}</p></div>
    </div>
);

export default Header;
'@

# 3. UPDATE CART DRAWER
$files["src/components/CartDrawer.jsx"] = @'
import React from 'react';
import { X, ShoppingCart, Image as ImageIcon } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const CartDrawer = ({ isOpen, onClose, cart = [], region }) => {
    if (!isOpen) return null;
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].cart;
    const safeCart = Array.isArray(cart) ? cart : [];
    const total = safeCart.reduce((sum, i) => sum + (i.priceUSD * region.rate * (i.qty || 1)), 0);
    
    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right">
                <div className="p-4 border-b flex justify-between items-center bg-slate-50">
                    <h2 className="font-bold text-lg flex items-center gap-2"><ShoppingCart className="w-5 h-5 text-teal-600"/> {t.title} ({safeCart.length})</h2>
                    <button onClick={onClose}><X /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {safeCart.length === 0 ? <div className="text-center py-20 text-slate-400"><ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-20"/><p>{t.empty}</p></div> : safeCart.map((item, idx) => (
                        <div key={idx} className="flex gap-4 p-3 border rounded-xl hover:shadow-sm">
                            <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden">
                                {item.img ? <img src={item.img} className="w-full h-full object-cover"/> : <ImageIcon className="w-8 h-8 text-slate-300"/>}
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-slate-800">{item.title}</h4>
                                <span className="text-teal-600 font-bold">{(item.priceUSD * region.rate).toFixed(2)} {region.symbol}</span>
                            </div>
                        </div>
                    ))}
                </div>
                {safeCart.length > 0 && (
                    <div className="p-6 border-t bg-slate-50">
                        <div className="flex justify-between font-bold text-xl mb-4"><span>{t.total}</span><span>{total.toFixed(2)} {region.symbol}</span></div>
                        <button onClick={() => alert("Checkout")} className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold shadow hover:bg-teal-700 transition">{t.checkout}</button>
                    </div>
                )}
            </div>
        </div>
    );
};
export default CartDrawer;
'@

# 4. UPDATE HOME
$files["src/pages/Home.jsx"] = @'
import React from 'react';
import { Store, Upload, Sparkles, Truck, Star, Check, Clock, ShieldCheck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { TRANSLATIONS, SERVICES } from '../data/constants';

const Home = ({ region, setView }) => {
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].home;

    return (
        <>
            <div className="relative bg-slate-900 py-24 px-4 sm:px-8 overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1520390138845-fd2d229dd552?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center"></div>
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">{t.heroTitle}</h1>
                    <p className="text-lg md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">{t.heroDesc}</p>
                    <button onClick={()=>setView('photo_gifts')} className="bg-teal-500 text-white px-12 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-teal-600 hover:scale-105 transition transform">{t.start}</button>
                </div>
            </div>

            <div className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-12 text-slate-800">{t.howItWorks}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <Step icon={Upload} title={t.step1} desc={t.step1Desc} color="text-teal-600" />
                        <Step icon={Sparkles} title={t.step2} desc={t.step2Desc} color="text-purple-600" />
                        <Step icon={Truck} title={t.step3} desc={t.step3Desc} color="text-blue-600" />
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-20">
                <h2 className="text-3xl font-bold mb-8 text-slate-800 flex items-center gap-2"><Star className="text-yellow-500 fill-yellow-500" /> {t.bestsellers}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {SERVICES.map(item => <ProductCard key={item.id} item={item} region={region} onClick={() => { if(item.id === 'c1') setView('calendar_details'); else setView('standard_prints'); }} />)}
                </div>
            </div>
        </>
    );
};

const Step = ({ icon: Icon, title, desc, color }) => (
    <div className="flex flex-col items-center">
        <div className={`w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center ${color} mb-6`}><Icon size={32}/></div>
        <h3 className="font-bold text-xl mb-2">{title}</h3>
        <p className="text-slate-500 max-w-xs">{desc}</p>
    </div>
);

export default Home;
'@

# 5. UPDATE PHOTO GIFTS
$files["src/pages/PhotoGifts.jsx"] = @'
import React from 'react';
import { Gift, DollarSign, Star, Grid, ChevronRight, Heart } from 'lucide-react';
import { TRANSLATIONS, GIFT_CATEGORIES } from '../data/constants';

const PhotoGifts = ({ region, setView }) => {
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].gifts;
    const lang = region.code === 'TR' ? 'tr' : 'en';

    const trending = [
        { id: 't1', title: 'Photo Mug', price: 9.99, img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=300&q=80' },
        { id: 't2', title: 'Custom Pillow', price: 24.99, img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&w=300&q=80' },
        { id: 't3', title: 'Wood Block', price: 29.99, img: 'https://images.unsplash.com/photo-1576669801775-ffdeb5a56751?auto=format&fit=crop&w=300&q=80' },
        { id: 't4', title: 'Key Chain', price: 7.99, img: 'https://images.unsplash.com/photo-1612459461529-57778b404d80?auto=format&fit=crop&w=300&q=80' },
    ];

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            <div className="relative bg-slate-900 h-[400px] overflow-hidden flex items-center">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513885535751-8b9238bd345a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80')] bg-cover bg-center opacity-40"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md">{t.heroTitle}</h1>
                    <p className="text-lg text-slate-200 max-w-xl mb-8 font-light drop-shadow">{t.heroDesc}</p>
                    <button className="bg-teal-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-teal-400 transition flex items-center gap-2 w-fit">
                        <Gift className="w-5 h-5"/> {t.shopAll}
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <PriceCard label={t.under25} icon={DollarSign} color="teal" sub={t.byPrice} />
                    <PriceCard label={t.under50} icon={Gift} color="purple" sub={t.byPrice} />
                    <PriceCard label={t.premium} icon={Star} color="amber" sub={t.byPrice} />
                </div>

                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-8">
                        <Grid className="w-6 h-6 text-slate-800"/>
                        <h2 className="text-3xl font-bold text-slate-900">{t.categories}</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {GIFT_CATEGORIES.map(cat => (
                            <div key={cat.id} className="group cursor-pointer">
                                <div className="aspect-square rounded-2xl overflow-hidden mb-3 relative">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition z-10"/>
                                    <img src={cat.img} alt={cat.title_en} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700" />
                                    <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-900 z-20 shadow-sm">
                                        From {cat.start}{region.symbol}
                                    </div>
                                </div>
                                <h3 className="font-bold text-lg text-slate-800 group-hover:text-teal-600 transition flex items-center justify-between">
                                    {lang === 'tr' ? cat.title_tr : cat.title_en}
                                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition transform -translate-x-2 group-hover:translate-x-0"/>
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100">
                     <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">{t.trending}</h2>
                            <p className="text-slate-500">Popular items picked by our community.</p>
                        </div>
                        <button className="text-teal-600 font-bold hover:underline">View All</button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {trending.map(item => (
                            <div key={item.id} className="group cursor-pointer">
                                <div className="aspect-[4/5] bg-slate-100 rounded-xl overflow-hidden mb-4 relative">
                                    <img src={item.img} className="w-full h-full object-cover" />
                                    <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:text-red-500 transition"><Heart className="w-4 h-4"/></button>
                                </div>
                                <h4 className="font-bold text-slate-900">{item.title}</h4>
                                <p className="text-teal-600 font-bold">{(item.price * region.rate).toFixed(2)} {region.symbol}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const PriceCard = ({ label, sub, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-between hover:shadow-xl transition cursor-pointer group">
        <div>
            <span className={`text-xs font-bold text-${color}-600 uppercase tracking-wide`}>{sub}</span>
            <h3 className={`text-2xl font-bold text-slate-800 mt-1 group-hover:text-${color}-700`}>{label}</h3>
        </div>
        <div className={`w-12 h-12 bg-${color}-50 rounded-full flex items-center justify-center group-hover:scale-110 transition`}>
            <Icon className={`w-6 h-6 text-${color}-600`}/>
        </div>
    </div>
);

export default PhotoGifts;
'@

# 6. CHECKOUT PAGE
$files["src/pages/Checkout.jsx"] = @'
import React, { useState } from 'react';
import { CreditCard, Truck, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const Checkout = ({ region, cart = [], setView }) => {
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].checkout;
    const [step, setStep] = useState(1);
    const [method, setMethod] = useState('card');
    
    // Safety check for cart
    const safeCart = Array.isArray(cart) ? cart : [];
    const subtotal = safeCart.reduce((acc, item) => acc + (item.priceUSD * region.rate * (item.qty || 1)), 0);
    const shipping = region.code === 'TR' ? 50 : 5;
    const total = subtotal + shipping;

    return (
        <div className="min-h-screen bg-slate-50 pb-20 pt-8">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between mb-8 px-4">
                        <Step number={1} title={t.steps.shipping} active={step >= 1} />
                        <div className={`flex-1 h-1 mx-4 ${step >= 2 ? 'bg-teal-600' : 'bg-slate-200'}`}></div>
                        <Step number={2} title={t.steps.payment} active={step >= 2} />
                        <div className={`flex-1 h-1 mx-4 ${step >= 3 ? 'bg-teal-600' : 'bg-slate-200'}`}></div>
                        <Step number={3} title={t.steps.review} active={step >= 3} />
                    </div>

                    <div className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-100 ${step !== 1 ? 'opacity-50 pointer-events-none' : ''}`}>
                        <h2 className="text-xl font-bold flex items-center gap-2 mb-6"><MapPin className="text-teal-600"/> {t.shippingHeader}</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <Input label={t.labels.fn} placeholder="John" />
                            <Input label={t.labels.ln} placeholder="Doe" />
                            <Input label={t.labels.addr} placeholder="123 Main St" className="col-span-2" />
                            <Input label={t.labels.city} placeholder="Istanbul" />
                            <Input label={t.labels.zip} placeholder="34000" />
                        </div>
                        {step === 1 && <button onClick={() => setStep(2)} className="mt-6 bg-teal-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-teal-700 transition">Continue</button>}
                    </div>

                    <div className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-100 ${step !== 2 ? 'opacity-50 pointer-events-none' : ''}`}>
                        <h2 className="text-xl font-bold flex items-center gap-2 mb-6"><CreditCard className="text-teal-600"/> {t.paymentHeader}</h2>
                        <div className="flex gap-4 mb-6">
                            <div onClick={()=>setMethod('card')} className={`flex-1 p-4 border-2 rounded-xl cursor-pointer flex items-center gap-3 ${method==='card' ? 'border-teal-600 bg-teal-50' : 'border-slate-200'}`}>
                                <CreditCard/> <span className="font-bold">{t.methods.card}</span>
                            </div>
                            <div onClick={()=>setMethod('wallet')} className={`flex-1 p-4 border-2 rounded-xl cursor-pointer flex items-center gap-3 ${method==='wallet' ? 'border-teal-600 bg-teal-50' : 'border-slate-200'}`}>
                                <ShieldCheck/> <span className="font-bold">{t.methods.wallet}</span>
                            </div>
                        </div>
                        {method === 'card' && (
                            <div className="space-y-4 p-4 bg-slate-50 rounded-xl">
                                <Input label={t.labels.card} placeholder="0000 0000 0000 0000" icon={<CreditCard size={16}/>} />
                                <div className="grid grid-cols-2 gap-4">
                                    <Input label={t.labels.exp} placeholder="MM/YY" />
                                    <Input label={t.labels.cvv} placeholder="123" />
                                </div>
                            </div>
                        )}
                        {step === 2 && (
                            <div className="flex gap-4 mt-6">
                                <button onClick={() => setStep(1)} className="text-slate-500 font-bold px-4">Back</button>
                                <button onClick={() => setStep(3)} className="bg-teal-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-teal-700 transition">Continue</button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-4">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 sticky top-24">
                        <h3 className="font-bold text-lg mb-4">{t.summary}</h3>
                        <div className="space-y-3 max-h-60 overflow-y-auto mb-6 pr-2">
                            {safeCart.map((item, i) => (
                                <div key={i} className="flex gap-3 text-sm">
                                    <div className="w-10 h-10 rounded bg-slate-100 overflow-hidden flex-shrink-0">
                                       <img src={item.img} className="w-full h-full object-cover"/>
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-bold text-slate-700 truncate">{item.title}</div>
                                        <div className="text-slate-500">{(item.priceUSD * region.rate).toFixed(2)} {region.symbol}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4 space-y-2 text-sm">
                            <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>{subtotal.toFixed(2)} {region.symbol}</span></div>
                            <div className="flex justify-between text-slate-600"><span>Shipping</span><span>{shipping.toFixed(2)} {region.symbol}</span></div>
                            <div className="flex justify-between font-bold text-lg text-slate-900 pt-2"><span>Total</span><span>{total.toFixed(2)} {region.symbol}</span></div>
                        </div>
                        <button disabled={step < 3} className="w-full mt-6 bg-slate-900 text-white py-4 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition">
                            {t.placeOrder}
                        </button>
                        <div className="text-center mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                            <ShieldCheck size={14}/> Secure SSL Encryption
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Step = ({ number, title, active }) => (
    <div className="flex items-center gap-2">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${active ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-500'}`}>{number}</div>
        <span className={`font-bold text-sm ${active ? 'text-slate-800' : 'text-slate-400 hidden sm:block'}`}>{title}</span>
    </div>
);

const Input = ({ label, placeholder, className, icon }) => (
    <div className={className}>
        <label className="block text-xs font-bold text-slate-600 mb-1.5">{label}</label>
        <div className="relative">
            <input type="text" placeholder={placeholder} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition" />
            {icon && <div className="absolute right-3 top-3 text-slate-400">{icon}</div>}
        </div>
    </div>
);
export default Checkout;
'@

# 7. WALLET PAGE
$files["src/pages/Wallet.jsx"] = @'
import React, { useState } from 'react';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Clock, Plus } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const Wallet = ({ region }) => {
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].wallet;
    
    const transactions = [
        { id: 1, type: 'dep', amount: 500, date: '2023-10-24', status: 'Completed' },
        { id: 2, type: 'pur', amount: -125.50, date: '2023-10-25', status: 'Completed' },
        { id: 3, type: 'pur', amount: -45.00, date: '2023-10-26', status: 'Pending' },
    ];

    return (
        <div className="bg-slate-50 min-h-screen py-10">
            <div className="max-w-4xl mx-auto px-6 space-y-8">
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <div className="flex items-center gap-2 text-slate-400 mb-2 font-medium"><WalletIcon className="w-5 h-5"/> {t.title}</div>
                            <h1 className="text-5xl font-extrabold tracking-tight">1,240.50 <span className="text-2xl font-normal opacity-60">{region.symbol}</span></h1>
                            <p className="text-sm text-slate-400 mt-2">{t.balance}</p>
                        </div>
                        <div className="flex gap-4">
                            <button className="bg-teal-500 hover:bg-teal-400 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition shadow-lg shadow-teal-900/50"><Plus size={18}/> {t.topUp}</button>
                            <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold transition backdrop-blur-sm">{t.withdraw}</button>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-lg text-slate-800">{t.history}</h3>
                        <button className="text-sm text-teal-600 font-bold hover:underline">View All</button>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {transactions.map(tr => (
                            <div key={tr.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${tr.type === 'dep' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600'}`}>
                                        {tr.type === 'dep' ? <ArrowDownLeft size={20}/> : <ArrowUpRight size={20}/>}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">{t.trans[tr.type]}</h4>
                                        <div className="text-xs text-slate-500 flex items-center gap-1"><Clock size={12}/> {tr.date}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className={`font-bold text-lg ${tr.type === 'dep' ? 'text-green-600' : 'text-slate-900'}`}>{tr.type === 'dep' ? '+' : ''}{tr.amount} {region.symbol}</div>
                                    <div className="text-xs text-slate-400 font-medium uppercase">{tr.status}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Wallet;
'@

# 8. UPDATE APP.JSX
$files["src/App.jsx"] = @'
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
'@

# 9. Write Files
foreach ($file in $files.Keys) {
    Set-Content -Path $file -Value $files[$file] -Encoding UTF8
    Write-Host "Updated file: $file" -ForegroundColor Gray
}

Write-Host "✅ Final Fix Applied! Run 'npm run dev' to see changes." -ForegroundColor Green