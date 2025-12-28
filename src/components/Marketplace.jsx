import React from 'react';
import { Image as ImageIcon, ChevronRight } from 'lucide-react';
import { TRANSLATIONS, SERVICES } from '../data/constants';

const Marketplace = ({ region, onServiceSelect }) => {
    const lang = region.code === 'TR' ? 'tr' : 'en';
    const svcs = SERVICES.filter(s => region.code === 'TR' || s.type !== 'physical');
    return (
        <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {svcs.map(s => (
                <div key={s.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition overflow-hidden group">
                    <div className="h-48 bg-slate-100 flex items-center justify-center group-hover:bg-teal-50 transition">
                        <ImageIcon className="w-12 h-12 text-slate-400 group-hover:text-teal-500"/>
                    </div>
                    <div className="p-6">
                        <div className="text-xs font-bold text-teal-600 uppercase mb-1">{s.category}</div>
                        <h3 className="font-bold text-lg mb-4">{lang === 'tr' ? s.title_tr : s.title_en}</h3>
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-xl">{s.priceUSD * region.rate} {region.symbol}</span>
                            <button onClick={()=>onServiceSelect(s)} className="bg-slate-900 text-white p-2 rounded-lg"><ChevronRight/></button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
export default Marketplace;