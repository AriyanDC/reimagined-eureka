import React, { useState } from 'react';
import { Calendar, CheckCircle, Clock } from 'lucide-react';

// این نسخه کاملاً مستقل است و برای اجرا به هیچ فایل دیگری (مثل constants.js) نیاز ندارد
const CalendarDetailsPage = ({ region, onAddToCart }) => {

    // تعریف متن‌ها و داده‌ها به صورت داخلی برای جلوگیری از خطای undefined
    const t = {
        title: "Custom Wall Calendar",
        subtitle: "Organize your year with your favorite memories.",
        sizeLabel: "Select Size",
        paperLabel: "Paper Type",
        addToCart: "Add to Cart",
        descTitle: "About this product",
        desc: "High-quality spiral bound calendar. Perfect for home or office. Customize each month with your favorite photos.",
        sizes: {
            s8x11: "8.5x11 inch (Standard)",
            s11x14: "11x14 inch (Large)",
            s12x12: "12x12 inch (Square)"
        },
        paper: {
            standard: "Standard Semi-Gloss",
            premium: "Premium Matte"
        }
    };

    const [size, setSize] = useState('s8x11');
    const [paper, setPaper] = useState('standard');

    // محاسبه نرخ ارز به صورت ایمن
    const rate = region?.rate || 1;
    const symbol = region?.symbol || '$';
    const basePrice = 19.99;

    const handleAdd = () => {
        // ساخت آیتم برای افزودن به سبد خرید
        onAddToCart({
            id: 'cal_' + Date.now(),
            title: `${t.title} (${t.sizes[size]}) - ${t.paper[paper]}`,
            priceUSD: basePrice,
            img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=400&q=80"
        });
    };

    return (
        // Added dark:bg-slate-900
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 transition-colors duration-300">
            {/* Added dark:bg-slate-800 dark:border-slate-700 */}
            <div className="max-w-5xl mx-auto bg-white dark:bg-slate-800 rounded-3xl shadow-sm overflow-hidden border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row animate-in slide-in-from-bottom-4 transition-colors">

                {/* بخش تصویر محصول */}
                {/* Added dark:bg-slate-700 */}
                <div className="md:w-1/2 bg-slate-100 dark:bg-slate-700 relative min-h-[400px]">
                    <img
                        src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80"
                        className="absolute inset-0 w-full h-full object-cover"
                        alt="Calendar"
                    />
                    {/* Added dark:bg-slate-900/90 dark:text-slate-200 */}
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-700 dark:text-slate-200 shadow-sm flex items-center gap-1 transition-colors">
                        <Calendar size={14}/> 12 Months
                    </div>
                </div>

                {/* بخش جزئیات و خرید */}
                <div className="md:w-1/2 p-8 md:p-12">
                    <div className="mb-8">
                        {/* Added dark:text-white */}
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">{t.title}</h1>
                        {/* Added dark:text-slate-400 */}
                        <p className="text-slate-500 dark:text-slate-400">{t.subtitle}</p>
                    </div>

                    <div className="space-y-6 mb-8">
                        {/* انتخاب سایز */}
                        <div>
                            {/* Added dark:text-slate-300 */}
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">{t.sizeLabel}</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {['s8x11', 's11x14', 's12x12'].map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setSize(s)}
                                        // Added complex dark mode classes for selected/unselected states
                                        className={`py-3 px-4 rounded-xl text-sm font-bold border-2 transition text-left flex items-center justify-between 
                                        ${size === s
                                            ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 dark:border-teal-500'
                                            : 'border-slate-100 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-slate-200 dark:hover:border-slate-500'}`}
                                    >
                                        {t.sizes[s]}
                                        {size === s && <CheckCircle size={16}/>}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* انتخاب نوع کاغذ */}
                        <div>
                            {/* Added dark:text-slate-300 */}
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">{t.paperLabel}</label>
                            <div className="flex gap-3">
                                {['standard', 'premium'].map(p => (
                                    <button
                                        key={p}
                                        onClick={() => setPaper(p)}
                                        // Added complex dark mode classes for selected/unselected states
                                        className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold border-2 transition 
                                        ${paper === p
                                            ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 dark:border-teal-500'
                                            : 'border-slate-100 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-slate-200 dark:hover:border-slate-500'}`}
                                    >
                                        {t.paper[p]}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* قیمت و دکمه خرید */}
                    {/* Added dark:bg-slate-900 */}
                    <div className="flex items-center justify-between mb-8 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl transition-colors">
                        {/* Added dark:text-slate-300 */}
                        <span className="font-bold text-slate-700 dark:text-slate-300">Total Price</span>
                        {/* Added dark:text-white */}
                        <span className="text-2xl font-bold text-slate-900 dark:text-white">{(basePrice * rate).toFixed(2)} {symbol}</span>
                    </div>

                    <button
                        onClick={handleAdd}
                        // Modified button to be Teal in dark mode for visibility
                        className="w-full bg-slate-900 dark:bg-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 dark:hover:bg-teal-500 transition flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform active:scale-[0.98]"
                    >
                        <CheckCircle size={20}/> {t.addToCart}
                    </button>

                    {/* توضیحات محصول */}
                    {/* Added dark:border-slate-700 */}
                    <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-700 transition-colors">
                        {/* Added dark:text-white */}
                        <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                            {/* Added dark:text-teal-400 */}
                            <Clock size={16} className="text-teal-600 dark:text-teal-400"/> {t.descTitle}
                        </h4>
                        {/* Added dark:text-slate-400 */}
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{t.desc}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CalendarDetailsPage;