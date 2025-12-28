
import React from 'react';
import { X, ShoppingCart, Image as ImageIcon } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const CartDrawer = ({ isOpen, onClose, cart = [], region }) => {
    if (!isOpen) return null;
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].cart;
    
    // Safety check: ensure cart is always an array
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