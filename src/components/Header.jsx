import React from 'react';
import { Camera, Search, ShoppingCart, User, HelpCircle } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const Header = ({ region, setView, user, cartCount, onAuthClick, toggleConcierge, toggleCart }) => {
    // Safe Translation Loading
    const langKey = (region && region.code === 'TR') ? 'tr' : 'en';
    const t = TRANSLATIONS[langKey] || TRANSLATIONS.en;

    return (
        // Added dark:bg-slate-900 dark:border-slate-800
        <header className="bg-white dark:bg-slate-900 border-b dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300">
            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
                <div onClick={() => setView('home')} className="flex items-center cursor-pointer gap-2 group">
                    <Camera className="h-8 w-8 text-teal-600 group-hover:text-teal-700 transition" />
                    {/* Added text-slate-900 dark:text-white */}
                    <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Pixel<span className="text-teal-600">Bridge</span>
                    </span>
                </div>

                <div className="hidden md:flex flex-1 max-w-xl relative mx-4">
                    {/* Added dark:bg-slate-800 dark:text-white dark:focus:ring-offset-slate-900 */}
                    <input
                        type="text"
                        placeholder={t.nav?.search || "Search..."}
                        className="w-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-full py-2 pl-4 pr-10 outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
                    />
                    <Search className="absolute right-3 top-2.5 text-slate-400 dark:text-slate-500 w-5 h-5" />
                </div>

                <div className="flex items-center gap-4">
                    {/* Auth */}
                    {user ? (
                        <div className="flex items-center space-x-1 cursor-pointer group" onClick={() => setView('wallet')}>
                            <User className="w-5 h-5 text-teal-700 dark:text-teal-500"/>
                            {/* Added dark:text-slate-200 */}
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                                {t.nav?.hi} {user.displayName?.toString().includes(" ") ? user.displayName.toString().split(" ")[0] : user.displayName}
                            </span>
                        </div>
                    ) : (
                        <button onClick={onAuthClick}
                                className="text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                            {t.nav?.login || "Login"}
                        </button>
                    )}

                    <button onClick={toggleConcierge}>
                        <HelpCircle className="w-6 h-6 text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"/>
                    </button>

                    <button onClick={toggleCart} className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <ShoppingCart className="w-6 h-6 text-slate-700 dark:text-slate-200"/>
                        {cartCount > 0 && <span
                            className="absolute top-0 right-0 bg-teal-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>}
                    </button>
                </div>
            </div>

            {/* Nav Menu (Simplified - No Mega Menus) */}
            {/* Added dark:border-slate-800 */}
            <div className="border-t dark:border-slate-800 transition-colors">
                <div className="max-w-7xl mx-auto px-4 flex gap-6 overflow-x-auto no-scrollbar">
                    {/* DIRECT LINKS - No Hover Menus */}
                    <NavBtn label={t.menu?.prints || "Prints"} action={() => setView('standard_prints')}/>
                    <NavBtn label={t.menu?.gifts || "Gifts"} action={() => setView('photo_gifts')} />
                    <NavBtn label={t.menu?.calendars || "Calendars"} action={() => setView('calendar_details')} />
                    <NavBtn label={t.menu?.deals || "Deals"} color="text-red-600 dark:text-red-400" action={() => {}} />
                </div>
            </div>
        </header>
    );
};

const NavBtn = ({ label, action, color }) => (
    <button
        onClick={action}
        // Added dark:text-slate-300 dark:hover:text-teal-400
        className={`py-3 text-sm font-bold border-b-4 border-transparent hover:text-teal-600 hover:border-teal-500 dark:hover:text-teal-400 dark:hover:border-teal-400 transition text-slate-700 dark:text-slate-300 ${color || ''}`}
    >
        {label}
    </button>
);

export default Header;