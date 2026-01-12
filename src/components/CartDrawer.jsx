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
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />

            {/* Added dark:bg-slate-900 */}
            <div className="relative w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right transition-colors duration-300">

                {/* Header */}
                {/* Added dark:bg-slate-800 dark:border-slate-700 */}
                <div className="p-4 border-b dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800 transition-colors">
                    {/* Added dark:text-white */}
                    <h2 className="font-bold text-lg flex items-center gap-2 text-slate-900 dark:text-white">
                        {/* Added dark:text-teal-400 */}
                        <ShoppingCart className="w-5 h-5 text-teal-600 dark:text-teal-400"/>
                        {t.title} ({safeCart.length})
                    </h2>
                    {/* Added dark:text-slate-400 dark:hover:text-white */}
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors">
                        <X />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {safeCart.length === 0 ? (
                        <div className="text-center py-20 text-slate-400 dark:text-slate-500">
                            <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-20"/>
                            <p>{t.empty}</p>
                        </div>
                    ) : (
                        safeCart.map((item, idx) => (
                            // Added dark:border-slate-700 dark:hover:bg-slate-800/50
                            <div key={idx} className="flex gap-4 p-3 border dark:border-slate-700 rounded-xl hover:shadow-sm dark:hover:bg-slate-800/50 transition-all">
                                {/* Added dark:bg-slate-800 */}
                                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                                    {item.img ? (
                                        <img src={item.img} className="w-full h-full object-cover" alt={item.title}/>
                                    ) : (
                                        // Added dark:text-slate-600
                                        <ImageIcon className="w-8 h-8 text-slate-300 dark:text-slate-600"/>
                                    )}
                                </div>
                                <div>
                                    {/* Added dark:text-slate-200 */}
                                    <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">{item.title}</h4>
                                    {/* Added dark:text-teal-400 */}
                                    <span className="text-teal-600 dark:text-teal-400 font-bold">
                                        {(item.priceUSD * region.rate).toFixed(2)} {region.symbol}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {safeCart.length > 0 && (
                    // Added dark:bg-slate-800 dark:border-slate-700
                    <div className="p-6 border-t dark:border-slate-700 bg-slate-50 dark:bg-slate-800 transition-colors">
                        <div className="flex justify-between font-bold text-xl mb-4 text-slate-900 dark:text-white">
                            <span>{t.total}</span>
                            <span>{total.toFixed(2)} {region.symbol}</span>
                        </div>
                        {/* Added dark:bg-teal-500 dark:hover:bg-teal-400 */}
                        <button
                            onClick={() => alert("Checkout")}
                            className="w-full bg-teal-600 dark:bg-teal-600 text-white py-3 rounded-xl font-bold shadow hover:bg-teal-700 dark:hover:bg-teal-500 transition-colors"
                        >
                            {t.checkout}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
export default CartDrawer;