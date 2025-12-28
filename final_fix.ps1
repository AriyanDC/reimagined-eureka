# PixelBridge Comprehensive Rescue (Prints & Calendar Fix)
$ErrorActionPreference = "Stop"

Write-Host "🚑 Fixing Data, Prints Page, and Calendar Page..." -ForegroundColor Cyan

$files = @{}

# 1. FIX DATA CONSTANTS (Added 'calendarDetails' & 'standardPrints')
$files["src/data/constants.js"] = @'
export const REGIONS = {
  TR: { code: "TR", name: "Türkiye", currency: "TRY", symbol: "₺", rate: 34.0, lang: "tr" },
  GLOBAL: { code: "US", name: "Global (USA)", currency: "USD", symbol: "$", rate: 1.0, lang: "en" }
};

export const TRANSLATIONS = {
  en: {
    nav: { brand: "PixelBridge", search: "Search products...", projects: "Projects", photos: "Photos", help: "Help", cart: "Cart", login: "Log In", join: "Join", hi: "Hi," },
    menu: { holiday: "Holiday", prints: "Prints", cards: "Cards", books: "Photo Books", canvas: "Canvas", decor: "Home Décor", calendars: "Calendars", gifts: "Gifts", mugs: "Mugs", deals: "Deals" },
    
    // STANDARD PRINTS DATA
    standardPrints: {
      title: "Classic Photo Prints",
      subtitle: "Museum-quality paper that lasts a lifetime.",
      drag: "Drag & drop your photos here",
      browse: "Browse Files",
      sizes: "Select Size",
      finish: "Paper Finish",
      addToCart: "Add to Cart",
      summary: "Order Summary",
      options: { 
        s4x6: "4x6 (Standard)", 
        s5x7: "5x7", 
        s8x10: "8x10",
        matte: "Matte",
        glossy: "Glossy"
      }
    },

    // CALENDAR DETAILS DATA (Fixes the crash)
    calendarDetails: {
      title: "Custom Wall Calendar",
      subtitle: "Organize your year with your favorite memories.",
      sizeLabel: "Select Size",
      paperLabel: "Paper Type",
      addToCart: "Add to Cart",
      descTitle: "About this product",
      desc: "High-quality spiral bound calendar. Perfect for home or office.",
      sizes: {
        s8x11: "8.5x11 (Standard)",
        s11x14: "11x14 (Large)",
        s12x12: "12x12 (Square)"
      },
      paper: {
        standard: "Standard Semi-Gloss",
        premium: "Premium Matte"
      }
    },
    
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
    
    // STANDARD PRINTS DATA
    standardPrints: {
      title: "Klasik Fotoğraf Baskısı",
      subtitle: "Ömür boyu saklayabileceğiniz müze kalitesinde kağıt.",
      drag: "Fotoğrafları buraya sürükleyin",
      browse: "Dosya Seç",
      sizes: "Boyut Seç",
      finish: "Kağıt Türü",
      addToCart: "Sepete Ekle",
      summary: "Sipariş Özeti",
      options: { 
        s4x6: "10x15 cm (Standart)", 
        s5x7: "13x18 cm", 
        s8x10: "20x25 cm",
        matte: "Mat",
        glossy: "Parlak"
      }
    },

    // CALENDAR DETAILS DATA
    calendarDetails: {
      title: "Duvar Takvimi",
      subtitle: "En sevdiğiniz anılarla yılınızı planlayın.",
      sizeLabel: "Boyut Seç",
      paperLabel: "Kağıt Türü",
      addToCart: "Sepete Ekle",
      descTitle: "Ürün Hakkında",
      desc: "Yüksek kaliteli spiralli takvim. Ev veya ofis için mükemmel.",
      sizes: {
        s8x11: "21x28 cm (Standart)",
        s11x14: "28x35 cm (Büyük)",
        s12x12: "30x30 cm (Kare)"
      },
      paper: {
        standard: "Standart Yarı Mat",
        premium: "Premium Mat"
      }
    },
    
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

# 2. FIX STANDARD PRINTS (Crash Proof)
$files["src/pages/StandardPrints.jsx"] = @'
import React, { useState } from 'react';
import { Upload, Plus, Trash2, CheckCircle, Image as ImageIcon } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const StandardPrintsPage = ({ region, onAddToCart }) => {
    // 1. Safe Translation Loading
    const langKey = (region && region.code === 'TR') ? 'tr' : 'en';
    const tRaw = TRANSLATIONS[langKey] || TRANSLATIONS.en;
    
    // 2. Local Default Fallback (Prevents Crash even if data is missing)
    const t = tRaw.standardPrints || {
        title: "Standard Prints",
        subtitle: "High quality prints.",
        drag: "Upload photos",
        browse: "Browse",
        sizes: "Size",
        finish: "Finish",
        addToCart: "Add to Cart",
        summary: "Summary",
        options: { s4x6: "4x6", s5x7: "5x7", s8x10: "8x10", matte: "Matte", glossy: "Glossy" }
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
            id: 'custom_print_' + Date.now(),
            title: `${t.options?.[size] || size} - ${t.options?.[finish] || finish}`,
            priceUSD: 0.19 * files.length,
            img: files[0].url
        };
        onAddToCart(item);
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{t.title}</h1>
                    <p className="text-slate-500">{t.subtitle}</p>
                </div>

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
                        <div className="md:col-span-8">
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <h3 className="font-bold mb-4 text-slate-800 flex items-center gap-2">
                                    <ImageIcon size={20}/> {files.length} Photos Selected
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

                        <div className="md:col-span-4">
                            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                                <h3 className="font-bold text-lg mb-6">{t.summary}</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.sizes}</label>
                                        <select value={size} onChange={(e) => setSize(e.target.value)} className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-teal-500">
                                            <option value="s4x6">{t.options?.s4x6 || "4x6"}</option>
                                            <option value="s5x7">{t.options?.s5x7 || "5x7"}</option>
                                            <option value="s8x10">{t.options?.s8x10 || "8x10"}</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.finish}</label>
                                        <div className="flex gap-2">
                                            {['matte', 'glossy'].map(opt => (
                                                <button key={opt} onClick={() => setFinish(opt)} className={`flex-1 py-2 rounded-lg text-sm font-bold border-2 transition ${finish === opt ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-100 text-slate-500 hover:border-slate-200'}`}>
                                                    {t.options?.[opt] || opt}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t flex justify-between items-center">
                                        <span className="text-slate-500">Total</span>
                                        <span className="text-xl font-bold text-slate-900">{(0.19 * files.length * region.rate).toFixed(2)} {region.symbol}</span>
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

# 3. FIX CALENDAR DETAILS (Crash Proof)
$files["src/pages/CalendarDetails.jsx"] = @'
import React, { useState } from 'react';
import { Calendar, CheckCircle } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const CalendarDetails = ({ region, setView, onAddToCart }) => {
    const langKey = (region && region.code === 'TR') ? 'tr' : 'en';
    const tRaw = TRANSLATIONS[langKey] || TRANSLATIONS.en;
    
    // Safety Fallback
    const t = tRaw.calendarDetails || {
        title: "Calendar",
        subtitle: "Custom Calendar",
        sizeLabel: "Size",
        paperLabel: "Paper",
        addToCart: "Add",
        descTitle: "About",
        desc: "Description",
        sizes: { s8x11: "8.5x11", s11x14: "11x14", s12x12: "12x12" },
        paper: { standard: "Standard", premium: "Premium" }
    };

    const [size, setSize] = useState('s8x11');
    const [paper, setPaper] = useState('standard');

    const handleAdd = () => {
        onAddToCart({
            id: 'cal_' + Date.now(),
            title: `${t.title} (${t.sizes?.[size] || size})`,
            priceUSD: 19.99,
            img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=400&q=80"
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-sm overflow-hidden border border-slate-100 flex flex-col md:flex-row">
                <div className="md:w-1/2 bg-slate-100 relative min-h-[400px]">
                    <img src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="md:w-1/2 p-8 md:p-12">
                    <div className="mb-8">
                        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{t.title}</h1>
                        <p className="text-slate-500">{t.subtitle}</p>
                    </div>

                    <div className="space-y-6 mb-8">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">{t.sizeLabel}</label>
                            <div className="grid grid-cols-2 gap-3">
                                {['s8x11', 's11x14', 's12x12'].map(s => (
                                    <button key={s} onClick={() => setSize(s)} className={`py-3 px-4 rounded-xl text-sm font-bold border-2 transition text-left ${size === s ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-100 text-slate-600 hover:border-slate-200'}`}>
                                        {t.sizes?.[s] || s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">{t.paperLabel}</label>
                            <div className="flex gap-3">
                                {['standard', 'premium'].map(p => (
                                    <button key={p} onClick={() => setPaper(p)} className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold border-2 transition ${paper === p ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-100 text-slate-600 hover:border-slate-200'}`}>
                                        {t.paper?.[p] || p}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-8 p-4 bg-slate-50 rounded-xl">
                        <span className="font-bold text-slate-700">Total</span>
                        <span className="text-2xl font-bold text-slate-900">{(19.99 * region.rate).toFixed(2)} {region.symbol}</span>
                    </div>

                    <button onClick={handleAdd} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition flex items-center justify-center gap-2">
                        <CheckCircle size={20}/> {t.addToCart}
                    </button>

                    <div className="mt-8 pt-8 border-t">
                        <h4 className="font-bold text-slate-900 mb-2">{t.descTitle}</h4>
                        <p className="text-slate-500 text-sm leading-relaxed">{t.desc}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default CalendarDetails;
'@

# 4. Write Files
foreach ($file in $files.Keys) {
    Set-Content -Path $file -Value $files[$file] -Encoding UTF8
    Write-Host "Updated file: $file" -ForegroundColor Gray
}

Write-Host "✅ ALL Pages Fixed! Please restart: 1. Ctrl+C 2. npm run dev" -ForegroundColor Green