import React from 'react';
import {
    Wallet as WalletIcon,
    ArrowUpRight,
    ArrowDownLeft,
    Clock,
    Plus,
    LogOut,
    CreditCard,
    Settings,
    Shield,
    User
} from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';
import { getAuth, signOut } from 'firebase/auth';
import { app } from '../firebaseconf';

const Wallet = ({ region, user, setView }) => {
    // Fallback if translation is missing for new sections
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].wallet || {};

    // Fallback user data if not logged in
    const userData = user || { displayName: 'Guest User', email: 'guest@example.com' };

    const transactions = [
        { id: 1, type: 'dep', amount: 500, date: '2023-10-24', status: 'Completed' },
        { id: 2, type: 'pur', amount: -125.50, date: '2023-10-25', status: 'Completed' },
        { id: 3, type: 'pur', amount: -45.00, date: '2023-10-26', status: 'Pending' },
    ];

    const savedCards = [
        { id: 1, last4: '4242', brand: 'Visa', exp: '12/24' },
        { id: 2, last4: '8812', brand: 'Mastercard', exp: '09/25' },
    ];

    const handleLogout = () => {
        const auth = getAuth(app);
        signOut(auth).then(() => {
            console.log("Signed out successfully");
            setView('home'); // Redirect to home
        }).catch((error) => {
            console.error("Sign out error", error);
        });
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-20 pt-10">
            <div className="max-w-4xl mx-auto px-6 space-y-8">

                {/* 1. Header with Profile & Logout */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 mb-4 md:mb-0 w-full md:w-auto">
                        <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700">
                            <User size={24} />
                        </div>
                        <div>
                            <h2 className="font-bold text-lg text-slate-800">{userData.displayName || 'Valued Customer'}</h2>
                            <p className="text-sm text-slate-500">{userData.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition font-medium w-full md:w-auto justify-center"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>

                {/* 2. Main Wallet Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden animate-fade-in">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <div className="flex items-center gap-2 text-slate-400 mb-2 font-medium">
                                <WalletIcon className="w-5 h-5"/> {t.title || "My Wallet"}
                            </div>
                            <h1 className="text-5xl font-extrabold tracking-tight">
                                1,240.50 <span className="text-2xl font-normal opacity-60">{region.symbol}</span>
                            </h1>
                            <p className="text-sm text-slate-400 mt-2">{t.balance || "Available Balance"}</p>
                        </div>
                        <div className="flex gap-4 w-full md:w-auto">
                            <button className="flex-1 md:flex-none bg-teal-500 hover:bg-teal-400 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-teal-900/50">
                                <Plus size={18}/> {t.topUp || "Top Up"}
                            </button>
                            <button className="flex-1 md:flex-none bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold transition backdrop-blur-sm">
                                {t.withdraw || "Withdraw"}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* 3. Transaction History (Takes up 2 columns) */}
                    <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-800">{t.history || "History"}</h3>
                            <button className="text-sm text-teal-600 font-bold hover:underline">View All</button>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {transactions.map(tr => (
                                <div key={tr.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition group">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${tr.type === 'dep' ? 'bg-green-100 text-green-600 group-hover:bg-green-200' : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'}`}>
                                            {tr.type === 'dep' ? <ArrowDownLeft size={20}/> : <ArrowUpRight size={20}/>}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800">
                                                {t.trans ? t.trans[tr.type] : (tr.type === 'dep' ? 'Deposit' : 'Purchase')}
                                            </h4>
                                            <div className="text-xs text-slate-500 flex items-center gap-1"><Clock size={12}/> {tr.date}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`font-bold text-lg ${tr.type === 'dep' ? 'text-green-600' : 'text-slate-900'}`}>
                                            {tr.type === 'dep' ? '+' : ''}{tr.amount} {region.symbol}
                                        </div>
                                        <div className="text-xs text-slate-400 font-medium uppercase">{tr.status}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 4. Side Panel: Cards & Settings */}
                    <div className="space-y-6">
                        {/* Saved Cards */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                            <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                                <CreditCard size={20} className="text-teal-600"/> Payment Methods
                            </h3>
                            <div className="space-y-3">
                                {savedCards.map(card => (
                                    <div key={card.id} className="border border-slate-200 rounded-lg p-3 flex justify-between items-center bg-slate-50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-5 bg-slate-300 rounded text-[10px] flex items-center justify-center font-bold text-white uppercase tracking-tighter">
                                                {card.brand}
                                            </div>
                                            <span className="text-sm font-medium text-slate-700">•••• {card.last4}</span>
                                        </div>
                                        <span className="text-xs text-slate-400">{card.exp}</span>
                                    </div>
                                ))}
                                <button className="w-full mt-2 py-2 text-sm text-teal-600 font-bold border border-dashed border-teal-200 rounded-lg hover:bg-teal-50 transition">
                                    + Add New Card
                                </button>
                            </div>
                        </div>

                        {/* Security/Settings Mockup */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                            <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                                <Shield size={20} className="text-teal-600"/> Security
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">Email Alerts</span>
                                    <div className="w-10 h-5 bg-teal-500 rounded-full relative cursor-pointer">
                                        <div className="w-3 h-3 bg-white rounded-full absolute right-1 top-1"></div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">2FA Enabled</span>
                                    <div className="w-10 h-5 bg-slate-200 rounded-full relative cursor-pointer">
                                        <div className="w-3 h-3 bg-white rounded-full absolute left-1 top-1"></div>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full mt-6 text-slate-500 text-sm flex items-center justify-center gap-2 hover:text-slate-800">
                                <Settings size={16} /> Advanced Settings
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wallet;