import React from 'react';
import { Gift, Grid, ChevronRight, Heart, Star } from 'lucide-react';
import { TRANSLATIONS, GIFT_CATEGORIES } from '../data/constants';

const DollarSign = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;

const PhotoGiftsPage = ({ region, setView }) => {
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
            <div className="relative bg-slate-900 h-[400px] overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513885535751-8b9238bd345a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80')] bg-cover bg-center opacity-40"></div>
                <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-center px-6">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md">{t.heroTitle}</h1>
                    <p className="text-lg text-slate-200 max-w-xl mb-8 font-light drop-shadow">{t.heroDesc}</p>
                    <button className="bg-teal-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-teal-400 transition w-fit flex items-center gap-2"><Gift className="w-5 h-5"/> {t.shopAll}</button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-between hover:shadow-xl transition cursor-pointer group"><div><span className="text-xs font-bold text-teal-600 uppercase tracking-wide">{t.byPrice}</span><h3 className="text-2xl font-bold text-slate-800 mt-1 group-hover:text-teal-700">{t.under25}</h3></div><div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center group-hover:scale-110 transition"><DollarSign className="w-6 h-6 text-teal-600"/></div></div>
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-between hover:shadow-xl transition cursor-pointer group"><div><span className="text-xs font-bold text-purple-600 uppercase tracking-wide">{t.byPrice}</span><h3 className="text-2xl font-bold text-slate-800 mt-1 group-hover:text-purple-700">{t.under50}</h3></div><div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center group-hover:scale-110 transition"><Gift className="w-6 h-6 text-purple-600"/></div></div>
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-between hover:shadow-xl transition cursor-pointer group"><div><span className="text-xs font-bold text-amber-600 uppercase tracking-wide">{t.byPrice}</span><h3 className="text-2xl font-bold text-slate-800 mt-1 group-hover:text-amber-700">{t.premium}</h3></div><div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center group-hover:scale-110 transition"><Star className="w-6 h-6 text-amber-600"/></div></div>
                </div>

                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-8"><Grid className="w-6 h-6 text-slate-800"/><h2 className="text-3xl font-bold text-slate-900">{t.categories}</h2></div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {GIFT_CATEGORIES.map(cat => (
                            <div key={cat.id} className="group cursor-pointer">
                                <div className="aspect-square rounded-2xl overflow-hidden mb-3 relative"><div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition z-10"/><img src={cat.img} alt={cat.title_en} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"/><div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-900 z-20 shadow-sm">From {cat.start}{region.symbol}</div></div>
                                <h3 className="font-bold text-lg text-slate-800 group-hover:text-teal-600 transition flex items-center justify-between">{lang === 'tr' ? cat.title_tr : cat.title_en}<ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition transform -translate-x-2 group-hover:translate-x-0"/></h3>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100">
                     <div className="flex items-center justify-between mb-8"><div><h2 className="text-3xl font-bold text-slate-900 mb-2">{t.trending}</h2><p className="text-slate-500">Popular items picked by our community.</p></div><button className="text-teal-600 font-bold hover:underline">View All</button></div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {trending.map(item => (
                            <div key={item.id} className="group cursor-pointer">
                                <div className="aspect-[4/5] bg-slate-100 rounded-xl overflow-hidden mb-4 relative"><img src={item.img} className="w-full h-full object-cover" /><button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:text-red-500 transition"><Heart className="w-4 h-4"/></button></div>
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
export default PhotoGiftsPage;