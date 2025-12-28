# PixelBridge Final Rescue Script
$ErrorActionPreference = "Stop"

Write-Host "🚑 Running Final Fix for PixelBridge..." -ForegroundColor Cyan

$files = @{}

# 1. FIX DATA CONSTANTS (Ensuring 'mega' object exists)
$files["src/data/constants.js"] = @'
export const REGIONS = {
  TR: { code: "TR", name: "Türkiye", currency: "TRY", symbol: "₺", rate: 34.0, lang: "tr" },
  GLOBAL: { code: "US", name: "Global (USA)", currency: "USD", symbol: "$", rate: 1.0, lang: "en" }
};

export const TRANSLATIONS = {
  en: {
    nav: { brand: "PixelBridge", search: "Search products...", projects: "Projects", photos: "Photos", help: "Help", cart: "Cart", login: "Log In", join: "Join", hi: "Hi," },
    menu: { holiday: "Holiday", prints: "Prints", cards: "Cards", books: "Photo Books", canvas: "Canvas", decor: "Home Décor", calendars: "Calendars", gifts: "Gifts", mugs: "Mugs", deals: "Deals" },
    
    // MEGA MENU DATA - Critical for Header
    mega: { 
      standard: "Standard Prints", 
      large: "Large Prints", 
      promoTitle: "Prints with wood stand", 
      promoBtn: "Browse all", 
      items: { s4x4: "4x4", s4x6: "4x6", s5x7: "5x7", s8x8: "8x8", wallet: "Wallet Prints", l11x14: "11x14", l12x12: "12x12", l16x20: "16x20" }, 
      badges: { new: "New", best: "Best Seller" } 
    },
    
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
    
    // MEGA MENU DATA - Critical for Header
    mega: { 
      standard: "Standart Baskı", 
      large: "Büyük Baskı", 
      promoTitle: "Ahşap standlı baskılar", 
      promoBtn: "Hepsini gör", 
      items: { s4x4: "10x10 cm", s4x6: "10x15 cm", s5x7: "13x18 cm", s8x8: "20x20 cm", wallet: "Cüzdan Boyu", l11x14: "28x35 cm", l12x12: "30x30 cm", l16x20: "40x50 cm" }, 
      badges: { new: "Yeni", best: "Çok Satan" } 
    },
    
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

# 2. FIX HEADER COMPONENT (Adding Safeties)
$files["src/components/Header.jsx"] = @'
import React from 'react';
import { Camera, Search, ShoppingCart, Calendar, Clock, User, HelpCircle, ChevronRight } from 'lucide-react';
import { REGIONS, TRANSLATIONS } from '../data/constants';

const Header = ({ region, setRegion, setView, user, cartCount, activeMenu, setActiveMenu, onAuthClick, toggleConcierge, toggleCart }) => {
    // Safety Fallback: If region code doesn't exist, default to 'en'
    const langKey = (region && region.code === 'TR') ? 'tr' : 'en';
    const t = TRANSLATIONS[langKey] || TRANSLATIONS.en;
    
    // CRITICAL FIX: Ensure mega object exists to prevent "Cannot read properties of undefined"
    const mega = t.mega || { 
        standard: "Prints", 
        large: "Large Prints", 
        promoTitle: "Promo", 
        promoBtn: "See All",
        items: {}, 
        badges: {} 
    };

    return (
        <header className="bg-white border-b sticky top-0 z-50">
            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
                <div onClick={() => setView('home')} className="flex items-center cursor-pointer gap-2 group">
                    <Camera className="h-8 w-8 text-teal-600 group-hover:text-teal-700 transition" />
                    <span className="text-2xl font-bold tracking-tight">Pixel<span className="text-teal-600">Bridge</span></span>
                </div>
                
                <div className="hidden md:flex flex-1 max-w-xl relative mx-4">
                    <input type="text" placeholder={t.nav?.search || "Search..."} className="w-full bg-slate-100 rounded-full py-2 pl-4 pr-10 outline-none focus:ring-2 focus:ring-teal-500" />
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
                            <span className="text-xs font-bold text-slate-700">{t.nav?.hi} {user.name.split(" ")[0]}</span>
                        </div>
                    ) : (
                        <button onClick={onAuthClick} className="text-sm font-bold text-slate-700 hover:text-teal-600">{t.nav?.login || "Login"}</button>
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
                    <NavBtn id="prints" label={t.menu?.prints || "Prints"} action={() => setView('standard_prints')} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                    <NavBtn id="gifts" label={t.menu?.gifts || "Gifts"} action={() => setView('photo_gifts')} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                    <NavBtn id="calendars" label={t.menu?.calendars || "Calendars"} action={() => setView('calendar_details')} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                    <NavBtn id="deals" label={t.menu?.deals || "Deals"} color="text-red-600" action={() => {}} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                </div>
            </div>

            {/* Mega Menu: Prints */}
            {activeMenu === 'prints' && (
                <div className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl z-40 animate-in fade-in slide-in-from-top-2" onMouseEnter={() => setActiveMenu('prints')} onMouseLeave={() => setActiveMenu(null)}>
                    <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-4 gap-8">
                        <div>
                            <h4 className="font-bold text-slate-900 mb-4">{mega.standard}</h4>
                            <ul className="space-y-2 text-sm text-slate-600">
                                {['s4x4','s4x6','s5x7','s8x8','wallet'].map(k => <li key={k} className="hover:text-teal-600 cursor-pointer">{mega.items[k] || k}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 mb-4">{mega.large}</h4>
                            <ul className="space-y-2 text-sm text-slate-600">
                                {['l11x14','l12x12','l16x20'].map(k => <li key={k} className="hover:text-teal-600 cursor-pointer">{mega.items[k] || k}</li>)}
                            </ul>
                        </div>
                        <div className="col-span-2 bg-slate-50 rounded-xl p-6 flex items-center justify-between">
                            <div>
                                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded mb-2 inline-block">{mega.badges?.new || "New"}</span>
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

# 3. Write Files
foreach ($file in $files.Keys) {
    Set-Content -Path $file -Value $files[$file] -Encoding UTF8
    Write-Host "Updated file: $file" -ForegroundColor Gray
}

Write-Host "✅ Application Repaired! Run 'npm run dev' now." -ForegroundColor Green