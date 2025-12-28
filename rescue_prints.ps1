# PixelBridge Emergency Rescue (Disconnecting Dependencies)
$ErrorActionPreference = "Stop"

Write-Host "🚑 Applying Safe Mode to Standard Prints Page..." -ForegroundColor Cyan

$files = @{}

# 1. REWRITE STANDARD PRINTS (Hardcoded Text - No External Data Dependency)
# This guarantees the page loads even if constants.js is broken.
$files["src/pages/StandardPrints.jsx"] = @'
import React, { useState } from 'react';
import { Upload, Plus, Trash2, CheckCircle, Image as ImageIcon } from 'lucide-react';
// We are intentionally NOT importing TRANSLATIONS here to stop the crash.

const StandardPrintsPage = ({ region, onAddToCart }) => {
    // HARDCODED DEFAULTS (Safe Mode)
    const t = {
        title: "Standard Prints",
        subtitle: "High quality photo prints.",
        drag: "Upload your photos",
        browse: "Browse",
        sizes: "Size",
        finish: "Finish",
        addToCart: "Add to Cart",
        summary: "Order Summary",
        options: { 
            s4x6: "4x6 inch", 
            s5x7: "5x7 inch", 
            s8x10: "8x10 inch", 
            matte: "Matte", 
            glossy: "Glossy" 
        }
    };

    const [files, setFiles] = useState([]);
    const [size, setSize] = useState('s4x6');
    const [finish, setFinish] = useState('matte');

    const handleFileUpload = (e) => {
        const newFiles = Array.from(e.target.files || []).map(file => ({
            id: Math.random().toString(36),
            name: file.name,
            url: URL.createObjectURL(file)
        }));
        setFiles([...files, ...newFiles]);
    };

    const removeFile = (id) => {
        setFiles(files.filter(f => f.id !== id));
    };

    const handleAddToCart = () => {
        if (files.length === 0) return;
        const item = {
            id: 'print_' + Date.now(),
            title: `Print ${t.options[size]} (${t.options[finish]})`,
            priceUSD: 0.19 * files.length,
            img: files[0].url
        };
        onAddToCart(item);
    };

    // Calculate Rate Safely
    const rate = region?.rate || 1;
    const symbol = region?.symbol || '$';

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{t.title}</h1>
                    <p className="text-slate-500">{t.subtitle}</p>
                </div>

                {/* Upload Section */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 border-dashed mb-8 text-center">
                    <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="hidden" id="file-upload" />
                    <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                        <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mb-4">
                            <Upload size={32} />
                        </div>
                        <span className="font-bold text-lg text-slate-700 mb-1">{t.drag}</span>
                        <span className="text-teal-600 font-bold hover:underline">{t.browse}</span>
                    </label>
                </div>

                {files.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-in slide-in-from-bottom-4">
                        {/* Gallery */}
                        <div className="md:col-span-8">
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <h3 className="font-bold mb-4 text-slate-800 flex items-center gap-2">
                                    <ImageIcon size={20}/> {files.length} Photos
                                </h3>
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                                    {files.map(f => (
                                        <div key={f.id} className="relative aspect-square rounded-lg overflow-hidden group bg-slate-100">
                                            <img src={f.url} className="w-full h-full object-cover" />
                                            <button onClick={() => removeFile(f.id)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition">
                                                <Trash2 size={12}/>
                                            </button>
                                        </div>
                                    ))}
                                    <label htmlFor="file-upload" className="aspect-square rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center cursor-pointer hover:border-teal-500 hover:bg-teal-50 transition text-slate-400 hover:text-teal-600">
                                        <Plus size={24}/>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Options Sidebar */}
                        <div className="md:col-span-4">
                            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                                <h3 className="font-bold text-lg mb-6">{t.summary}</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.sizes}</label>
                                        <select value={size} onChange={(e) => setSize(e.target.value)} className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-teal-500">
                                            <option value="s4x6">{t.options.s4x6}</option>
                                            <option value="s5x7">{t.options.s5x7}</option>
                                            <option value="s8x10">{t.options.s8x10}</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.finish}</label>
                                        <div className="flex gap-2">
                                            {['matte', 'glossy'].map(opt => (
                                                <button key={opt} onClick={() => setFinish(opt)} className={`flex-1 py-2 rounded-lg text-sm font-bold border-2 transition ${finish === opt ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-100 text-slate-500 hover:border-slate-200'}`}>
                                                    {t.options[opt]}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t flex justify-between items-center">
                                        <span className="text-slate-500">Total</span>
                                        <span className="text-xl font-bold text-slate-900">{(0.19 * files.length * rate).toFixed(2)} {symbol}</span>
                                    </div>
                                    <button onClick={handleAddToCart} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition flex items-center justify-center gap-2">
                                        <CheckCircle size={18}/> {t.addToCart}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StandardPrintsPage;
'@

# 2. ENSURE CONSTANTS ARE FULL (Just in case)
$files["src/data/constants.js"] = @'
export const REGIONS = {
  TR: { code: "TR", name: "Türkiye", currency: "TRY", symbol: "₺", rate: 34.0, lang: "tr" },
  GLOBAL: { code: "US", name: "Global (USA)", currency: "USD", symbol: "$", rate: 1.0, lang: "en" }
};

export const TRANSLATIONS = {
  en: {
    nav: { brand: "PixelBridge", search: "Search products...", projects: "Projects", photos: "Photos", help: "Help", cart: "Cart", login: "Log In", join: "Join", hi: "Hi," },
    menu: { holiday: "Holiday", prints: "Prints", cards: "Cards", books: "Photo Books", canvas: "Canvas", decor: "Home Décor", calendars: "Calendars", gifts: "Gifts", mugs: "Mugs", deals: "Deals" },
    calendarDetails: { title: "Custom Calendar", subtitle: "Organize your year.", sizeLabel: "Select Size", paperLabel: "Paper Type", addToCart: "Add to Cart", descTitle: "About", desc: "High quality calendar.", sizes: { s8x11: "8.5x11", s11x14: "11x14", s12x12: "12x12" }, paper: { standard: "Standard", premium: "Premium" } },
    standardPrints: { title: "Standard Prints", subtitle: "Print your memories.", drag: "Drag photos", browse: "Browse", sizes: "Size", finish: "Finish", addToCart: "Add to Cart", summary: "Summary", options: { s4x6: "4x6", s5x7: "5x7", s8x10: "8x10", matte: "Matte", glossy: "Glossy" } },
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
    calendarDetails: { title: "Takvim", subtitle: "Yılınızı planlayın.", sizeLabel: "Boyut", paperLabel: "Kağıt", addToCart: "Sepete Ekle", descTitle: "Hakkında", desc: "Kaliteli takvim.", sizes: { s8x11: "21x28", s11x14: "28x35", s12x12: "30x30" }, paper: { standard: "Standart", premium: "Premium" } },
    standardPrints: { title: "Standart Baskı", subtitle: "Anılarınızı basın.", drag: "Fotoğraf yükle", browse: "Gözat", sizes: "Boyut", finish: "Kağıt", addToCart: "Sepete Ekle", summary: "Özet", options: { s4x6: "10x15", s5x7: "13x18", s8x10: "20x25", matte: "Mat", glossy: "Parlak" } },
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

# 3. FIX HEADER (To ensure no other crashes)
$files["src/components/Header.jsx"] = @'
import React from 'react';
import { Camera, Search, ShoppingCart, User, HelpCircle } from 'lucide-react';
import { REGIONS, TRANSLATIONS } from '../data/constants';

const Header = ({ region, setRegion, setView, user, cartCount, activeMenu, setActiveMenu, onAuthClick, toggleConcierge, toggleCart }) => {
    const langKey = (region && region.code === 'TR') ? 'tr' : 'en';
    const t = TRANSLATIONS[langKey] || TRANSLATIONS.en;

    return (
        <header className="bg-white border-b sticky top-0 z-50">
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
                    <div className="hidden lg:flex bg-slate-100 rounded-full p-1">
                        {Object.values(REGIONS).map(r => (
                            <button key={r.code} onClick={() => setRegion(r)} className={`px-3 py-1 text-xs font-bold rounded-full transition ${region.code === r.code ? 'bg-white shadow text-teal-700' : 'text-slate-500'}`}>{r.code}</button>
                        ))}
                    </div>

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
            
            <div className="border-t">
                <div className="max-w-7xl mx-auto px-4 flex gap-6 overflow-x-auto no-scrollbar">
                    <NavBtn label={t.menu?.prints || "Prints"} action={() => setView('standard_prints')} />
                    <NavBtn label={t.menu?.gifts || "Gifts"} action={() => setView('photo_gifts')} />
                    <NavBtn label={t.menu?.calendars || "Calendars"} action={() => setView('calendar_details')} />
                    <NavBtn label={t.menu?.deals || "Deals"} color="text-red-600" action={() => {}} />
                </div>
            </div>
        </header>
    );
};

const NavBtn = ({ label, action, color }) => (
    <button 
        onClick={action}
        className={`py-3 text-sm font-bold border-b-4 border-transparent hover:text-teal-600 hover:border-teal-500 transition text-slate-700 ${color || ''}`}
    >
        {label}
    </button>
);

export default Header;
'@

# 4. Write Files
foreach ($file in $files.Keys) {
    Set-Content -Path $file -Value $files[$file] -Encoding UTF8
    Write-Host "Updated file: $file" -ForegroundColor Gray
}

Write-Host "✅ Files overwritten! 1. Stop Server (Ctrl+C), 2. Restart (npm run dev)." -ForegroundColor Green