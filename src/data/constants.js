
export const REGIONS = {
  TR: { code: "TR", name: "Türkiye", currency: "TRY", symbol: "₺", rate: 34.0, lang: "tr" },
  GLOBAL: { code: "US", name: "Global (USA)", currency: "USD", symbol: "$", rate: 1.0, lang: "en" }
};

export const TRANSLATIONS = {
  en: {
    nav: { brand: "PixelBridge", search: "Search products...", projects: "Projects", photos: "Photos", help: "Help", cart: "Cart", login: "Log In", join: "Join", hi: "Hi," },
    menu: { holiday: "Holiday", prints: "Prints", cards: "Cards", books: "Photo Books", canvas: "Canvas", decor: "Home Décor", calendars: "Calendars", gifts: "Gifts", mugs: "Mugs", deals: "Deals" },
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