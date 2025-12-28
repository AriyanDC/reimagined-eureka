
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