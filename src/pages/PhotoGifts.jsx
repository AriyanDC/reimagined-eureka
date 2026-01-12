import React from 'react';
import { Gift, DollarSign, Star, Grid, ChevronRight, Heart } from 'lucide-react';
import { TRANSLATIONS, GIFT_CATEGORIES } from '../data/constants';

const PhotoGifts = ({ region }) => {
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].gifts;
    const lang = region.code === 'TR' ? 'tr' : 'en';

    const trending = [
        { id: 't1', title: 'Photo Mug', price: 9.99, img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=300&q=80' },
        { id: 't2', title: 'Custom Pillow', price: 24.99, img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&w=300&q=80' },
        { id: 't3', title: 'Wood Block', price: 29.99, img: 'https://images.unsplash.com/photo-1576669801775-ffdeb5a56751?auto=format&fit=crop&w=300&q=80' },
        { id: 't4', title: 'Key Chain', price: 7.99, img: 'https://images.unsplash.com/photo-1612459461529-57778b404d80?auto=format&fit=crop&w=300&q=80' },
    ];

    return (
        // Added dark:bg-slate-900
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20 transition-colors duration-300">
            {/* Hero Section (Already dark themed, so no changes needed for dark mode specifically) */}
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
                {/* Price Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <PriceCard label={t.under25} icon={DollarSign} color="teal" sub={t.byPrice} />
                    <PriceCard label={t.under50} icon={Gift} color="purple" sub={t.byPrice} />
                    <PriceCard label={t.premium} icon={Star} color="amber" sub={t.byPrice} />
                </div>

                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-8">
                        {/* Added dark:text-white */}
                        <Grid className="w-6 h-6 text-slate-800 dark:text-white"/>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{t.categories}</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {GIFT_CATEGORIES.map(cat => (
                            <div key={cat.id} className="group cursor-pointer">
                                <div className="aspect-square rounded-2xl overflow-hidden mb-3 relative shadow-md dark:shadow-none">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition z-10"/>

                                    <img src={cat.img} alt={cat.title_en} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700" />

                                    {/* Added dark:bg-slate-800 dark:text-white */}
                                    <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-900 dark:text-white z-20 shadow-sm border border-slate-100 dark:border-slate-700">
                                        From {cat.start}{region.symbol}
                                    </div>
                                </div>
                                {/* Added dark:text-slate-200 dark:group-hover:text-teal-400 */}
                                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-200 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition flex items-center justify-between">
                                    {lang === 'tr' ? cat.title_tr : cat.title_en}
                                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition transform -translate-x-2 group-hover:translate-x-0"/>
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trending Section */}
                {/* Added dark:bg-slate-800 dark:border-slate-700 */}
                <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-700 transition-colors">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            {/* Added dark:text-white dark:text-slate-400 */}
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{t.trending}</h2>
                            <p className="text-slate-500 dark:text-slate-400">Popular items picked by our community.</p>
                        </div>
                        <button className="text-teal-600 dark:text-teal-400 font-bold hover:underline">View All</button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {trending.map(item => (
                            <div key={item.id} className="group cursor-pointer">
                                {/* Added dark:bg-slate-700 */}
                                <div className="aspect-[4/5] bg-slate-100 dark:bg-slate-700 rounded-xl overflow-hidden mb-4 relative">

                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                                    <button className="absolute top-3 right-3 p-2 bg-white dark:bg-slate-800 rounded-full shadow hover:text-red-500 dark:hover:text-red-400 dark:text-slate-200 transition">
                                        <Heart className="w-4 h-4"/>
                                    </button>
                                </div>
                                {/* Added dark:text-white */}
                                <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                                {/* Added dark:text-teal-400 */}
                                <p className="text-teal-600 dark:text-teal-400 font-bold">{(item.price * region.rate).toFixed(2)} {region.symbol}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const PriceCard = ({ label, sub, icon: Icon, color }) => {
    // Map colors to handle dynamic classes safely if not using safelist,
    // but here we assume tailwind can pick them up or we use a simple map.
    // For simplicity, we keep the dynamic logic but add dark variants.

    return (
        // Added dark:bg-slate-800 dark:border-slate-700
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center justify-between hover:shadow-xl transition cursor-pointer group">
            <div>
                {/* Added dark:text-{color}-400 */}
                <span className={`text-xs font-bold text-${color}-600 dark:text-${color}-400 uppercase tracking-wide`}>{sub}</span>
                {/* Added dark:text-white dark:group-hover:text-{color}-400 */}
                <h3 className={`text-2xl font-bold text-slate-800 dark:text-white mt-1 group-hover:text-${color}-700 dark:group-hover:text-${color}-400 transition-colors`}>{label}</h3>
            </div>
            {/* Added dark:bg-{color}-900/30 */}
            <div className={`w-12 h-12 bg-${color}-50 dark:bg-${color}-900/30 rounded-full flex items-center justify-center group-hover:scale-110 transition`}>
                {/* Added dark:text-{color}-400 */}
                <Icon className={`w-6 h-6 text-${color}-600 dark:text-${color}-400`}/>
            </div>
        </div>
    );
};

export default PhotoGifts;