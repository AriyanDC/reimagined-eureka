import React, { useState } from 'react';
import {
    Wallet as WalletIcon,
    ArrowUpRight,
    ArrowDownLeft,
    Clock,
    Plus,
    LogOut,
    User,
    Settings as SettingsIcon,
    Bell,
    Globe,
    Moon,
    ChevronRight,
    ToggleLeft,
    ToggleRight
} from 'lucide-react';
import { REGIONS, TRANSLATIONS } from '../data/constants';
import { getAuth, signOut } from 'firebase/auth';
import { app } from '../firebaseconf';

// 1. Destructure darkMode and setDarkMode from props
const Wallet = ({ region, setRegion, user, setView, darkMode, setDarkMode }) => {

    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].wallet || {};
    const userData = user || { displayName: 'Guest User', email: 'guest@example.com' };
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    const transactions = [
        { id: 1, type: 'dep', amount: 500, date: '2023-10-24', status: 'Completed' },
        { id: 2, type: 'pur', amount: -125.50, date: '2023-10-25', status: 'Completed' },
        { id: 3, type: 'pur', amount: -45.00, date: '2023-10-26', status: 'Pending' },
        { id: 4, type: 'pur', amount: -22.00, date: '2023-10-27', status: 'Completed' },
    ];

    const handleLogout = () => {
        const auth = getAuth(app);
        signOut(auth).then(() => {
            console.log("Signed out successfully");
            setView('home');
        }).catch((error) => {
            console.error("Sign out error", error);
        });
    };

    return (
        // Added dark:bg-slate-900 to main container
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen pb-20 pt-10 transition-colors duration-300">
            <div className="max-w-5xl mx-auto px-6 space-y-8">

                {/* 1. Header with Profile & Logout */}
                {/* Added dark:bg-slate-800 dark:border-slate-700 */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors">
                    <div className="flex items-center gap-4 mb-4 md:mb-0 w-full md:w-auto">
                        <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center text-teal-700 dark:text-teal-400">
                            <User size={24} />
                        </div>
                        <div>
                            {/* Added dark:text-white */}
                            <h2 className="font-bold text-lg text-slate-800 dark:text-white">{userData.displayName || 'Valued Customer'}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{userData.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 px-4 py-2 rounded-lg transition font-medium w-full md:w-auto justify-center"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>

                {/* 2. Main Wallet Card */}
                {/* Dark mode handles itself mostly via the hardcoded slate-900 gradient, but we ensure text is legible */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-950 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden animate-fade-in border border-transparent dark:border-slate-700">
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
                                <Plus size={22}/> {t.topUp || "Top Up"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Grid Layout (50/50) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* 3. Transaction History */}
                    {/* Added dark:bg-slate-800 dark:border-slate-700 */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden h-fit transition-colors">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-800 dark:text-white">{t.history || "History"}</h3>
                            <button className="text-sm text-teal-600 dark:text-teal-400 font-bold hover:underline">View All</button>
                        </div>
                        <div className="divide-y divide-slate-50 dark:divide-slate-700">
                            {transactions.map(tr => (
                                <div key={tr.id} className="p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition group">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors 
                                            ${tr.type === 'dep'
                                            ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 group-hover:bg-green-200 dark:group-hover:bg-green-900/50'
                                            : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-600'}`}>
                                            {tr.type === 'dep' ? <ArrowDownLeft size={20}/> : <ArrowUpRight size={20}/>}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800 dark:text-slate-100">
                                                {t.trans ? t.trans[tr.type] : (tr.type === 'dep' ? 'Deposit' : 'Purchase')}
                                            </h4>
                                            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1"><Clock size={12}/> {tr.date}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`font-bold text-lg ${tr.type === 'dep' ? 'text-green-600 dark:text-green-400' : 'text-slate-900 dark:text-white'}`}>
                                            {tr.type === 'dep' ? '+' : ''}{tr.amount} {region.symbol}
                                        </div>
                                        <div className="text-xs text-slate-400 font-medium uppercase">{tr.status}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 4. Side Panel: Settings */}
                    <div className="space-y-6">
                        {/* Added dark:bg-slate-800 dark:border-slate-700 */}
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 h-full transition-colors">
                            <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                                <SettingsIcon size={20} className="text-slate-500 dark:text-slate-400"/> Settings
                            </h3>

                            <div className="space-y-6">
                                {/* Notification Toggle */}
                                <div
                                    className="flex items-center justify-between group cursor-pointer"
                                    onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/50 transition">
                                            <Bell size={16} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Notifications</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Transaction alerts</p>
                                        </div>
                                    </div>
                                    <button className={`text-2xl transition-colors ${notificationsEnabled ? 'text-teal-500 dark:text-teal-400' : 'text-slate-300 dark:text-slate-600'}`}>
                                        {notificationsEnabled ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                                    </button>
                                </div>

                                {/* Language Preference */}
                                <div className="flex items-center justify-between group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center group-hover:bg-orange-100 dark:group-hover:bg-orange-900/50 transition">
                                            <Globe size={16} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Language</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{region.code === 'TR' ? 'Turkish' : 'English'}</p>
                                        </div>
                                    </div>

                                    {/* Region Switcher */}
                                    <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                                        {Object.values(REGIONS).map(r => (
                                            <button
                                                key={r.code}
                                                onClick={() => setRegion(r)}
                                                className={`px-3 py-1 text-xs font-bold rounded-md transition 
                                                ${region.code === r.code
                                                    ? 'bg-white dark:bg-slate-600 shadow text-teal-700 dark:text-teal-300'
                                                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600'}`}
                                            >
                                                {r.code}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Dark Mode Real Toggle */}
                                <div
                                    className="flex items-center justify-between group cursor-pointer"
                                    onClick={() => setDarkMode(!darkMode)}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center group-hover:bg-slate-200 dark:group-hover:bg-slate-600 transition">
                                            <Moon size={16} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Dark Mode</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">App appearance</p>
                                        </div>
                                    </div>
                                    <button className={`text-2xl transition-colors ${darkMode ? 'text-teal-500 dark:text-teal-400' : 'text-slate-300 dark:text-slate-600'}`}>
                                        {darkMode ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                                    </button>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                                <button className="w-full text-sm text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition flex items-center justify-center gap-2">
                                    Manage Payment Methods <ChevronRight size={14}/>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wallet;