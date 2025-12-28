import React from 'react';

const ProductCard = ({ item, region, onClick, showStartPrice = false }) => {
    const lang = region.code === 'TR' ? 'tr' : 'en';
    const title = lang === 'tr' ? (item.title_tr || item.title) : (item.title_en || item.title);
    
    return (
        <div onClick={() => onClick && onClick(item)} className="group cursor-pointer bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition overflow-hidden">
            <div className="aspect-square bg-slate-100 overflow-hidden relative">
                <img src={item.image || item.img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                {showStartPrice && <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold">From {(item.start * region.rate).toFixed(0)}{region.symbol}</div>}
            </div>
            <div className="p-4">
                <div className="text-xs font-bold text-teal-600 uppercase mb-1">{item.category}</div>
                <h3 className="font-bold text-slate-800 mb-2 truncate">{title}</h3>
                {!showStartPrice && item.priceUSD && (
                    <span className="text-lg font-bold text-teal-700">
                        {(item.priceUSD * region.rate).toFixed(2)} {region.symbol}
                    </span>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
