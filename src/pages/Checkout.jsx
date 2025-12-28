
import React, { useState } from 'react';
import { CreditCard, Truck, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const Checkout = ({ region, cart = [], setView }) => {
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].checkout;
    const [step, setStep] = useState(1);
    const [method, setMethod] = useState('card');
    
    // Safety check for cart
    const safeCart = Array.isArray(cart) ? cart : [];
    const subtotal = safeCart.reduce((acc, item) => acc + (item.priceUSD * region.rate * (item.qty || 1)), 0);
    const shipping = region.code === 'TR' ? 50 : 5;
    const total = subtotal + shipping;

    return (
        <div className="min-h-screen bg-slate-50 pb-20 pt-8">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between mb-8 px-4">
                        <Step number={1} title={t.steps.shipping} active={step >= 1} />
                        <div className={`flex-1 h-1 mx-4 ${step >= 2 ? 'bg-teal-600' : 'bg-slate-200'}`}></div>
                        <Step number={2} title={t.steps.payment} active={step >= 2} />
                        <div className={`flex-1 h-1 mx-4 ${step >= 3 ? 'bg-teal-600' : 'bg-slate-200'}`}></div>
                        <Step number={3} title={t.steps.review} active={step >= 3} />
                    </div>

                    <div className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-100 ${step !== 1 ? 'opacity-50 pointer-events-none' : ''}`}>
                        <h2 className="text-xl font-bold flex items-center gap-2 mb-6"><MapPin className="text-teal-600"/> {t.shippingHeader}</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <Input label={t.labels.fn} placeholder="John" />
                            <Input label={t.labels.ln} placeholder="Doe" />
                            <Input label={t.labels.addr} placeholder="123 Main St" className="col-span-2" />
                            <Input label={t.labels.city} placeholder="Istanbul" />
                            <Input label={t.labels.zip} placeholder="34000" />
                        </div>
                        {step === 1 && <button onClick={() => setStep(2)} className="mt-6 bg-teal-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-teal-700 transition">Continue</button>}
                    </div>

                    <div className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-100 ${step !== 2 ? 'opacity-50 pointer-events-none' : ''}`}>
                        <h2 className="text-xl font-bold flex items-center gap-2 mb-6"><CreditCard className="text-teal-600"/> {t.paymentHeader}</h2>
                        <div className="flex gap-4 mb-6">
                            <div onClick={()=>setMethod('card')} className={`flex-1 p-4 border-2 rounded-xl cursor-pointer flex items-center gap-3 ${method==='card' ? 'border-teal-600 bg-teal-50' : 'border-slate-200'}`}>
                                <CreditCard/> <span className="font-bold">{t.methods.card}</span>
                            </div>
                            <div onClick={()=>setMethod('wallet')} className={`flex-1 p-4 border-2 rounded-xl cursor-pointer flex items-center gap-3 ${method==='wallet' ? 'border-teal-600 bg-teal-50' : 'border-slate-200'}`}>
                                <ShieldCheck/> <span className="font-bold">{t.methods.wallet}</span>
                            </div>
                        </div>
                        {method === 'card' && (
                            <div className="space-y-4 p-4 bg-slate-50 rounded-xl">
                                <Input label={t.labels.card} placeholder="0000 0000 0000 0000" icon={<CreditCard size={16}/>} />
                                <div className="grid grid-cols-2 gap-4">
                                    <Input label={t.labels.exp} placeholder="MM/YY" />
                                    <Input label={t.labels.cvv} placeholder="123" />
                                </div>
                            </div>
                        )}
                        {step === 2 && (
                            <div className="flex gap-4 mt-6">
                                <button onClick={() => setStep(1)} className="text-slate-500 font-bold px-4">Back</button>
                                <button onClick={() => setStep(3)} className="bg-teal-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-teal-700 transition">Continue</button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-4">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 sticky top-24">
                        <h3 className="font-bold text-lg mb-4">{t.summary}</h3>
                        <div className="space-y-3 max-h-60 overflow-y-auto mb-6 pr-2">
                            {safeCart.map((item, i) => (
                                <div key={i} className="flex gap-3 text-sm">
                                    <div className="w-10 h-10 rounded bg-slate-100 overflow-hidden flex-shrink-0">
                                       <img src={item.img} className="w-full h-full object-cover"/>
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-bold text-slate-700 truncate">{item.title}</div>
                                        <div className="text-slate-500">{(item.priceUSD * region.rate).toFixed(2)} {region.symbol}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4 space-y-2 text-sm">
                            <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>{subtotal.toFixed(2)} {region.symbol}</span></div>
                            <div className="flex justify-between text-slate-600"><span>Shipping</span><span>{shipping.toFixed(2)} {region.symbol}</span></div>
                            <div className="flex justify-between font-bold text-lg text-slate-900 pt-2"><span>Total</span><span>{total.toFixed(2)} {region.symbol}</span></div>
                        </div>
                        <button disabled={step < 3} className="w-full mt-6 bg-slate-900 text-white py-4 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition">
                            {t.placeOrder}
                        </button>
                        <div className="text-center mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                            <ShieldCheck size={14}/> Secure SSL Encryption
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Step = ({ number, title, active }) => (
    <div className="flex items-center gap-2">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${active ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-500'}`}>{number}</div>
        <span className={`font-bold text-sm ${active ? 'text-slate-800' : 'text-slate-400 hidden sm:block'}`}>{title}</span>
    </div>
);

const Input = ({ label, placeholder, className, icon }) => (
    <div className={className}>
        <label className="block text-xs font-bold text-slate-600 mb-1.5">{label}</label>
        <div className="relative">
            <input type="text" placeholder={placeholder} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition" />
            {icon && <div className="absolute right-3 top-3 text-slate-400">{icon}</div>}
        </div>
    </div>
);
export default Checkout;