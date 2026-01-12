import React from 'react';
import { Camera, Search, ShoppingCart, User, HelpCircle } from 'lucide-react';
import { REGIONS, TRANSLATIONS } from '../data/constants';

const Header = ({ region, setRegion, setView, user, cartCount, activeMenu, setActiveMenu, onAuthClick, toggleConcierge, toggleCart }) => {
    // Safe Translation Loading
    const langKey = (region && region.code === 'TR') ? 'tr' : 'en';
    const t = TRANSLATIONS[langKey] || TRANSLATIONS.en;
    console.log(user);
    return (
        <header className="bg-white border-b sticky top-0 z-50">
            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
                <div onClick={() => setView('home')} className="flex items-center cursor-pointer gap-2 group">
                    <Camera className="h-8 w-8 text-teal-600 group-hover:text-teal-700 transition" />
                    <span className="text-2xl font-bold tracking-tight">Pixel<span className="text-teal-600">Bridge</span></span>
                </div>
                
                <div className="hidden md:flex flex-1 max-w-xl relative mx-4">
                    <input type="text" placeholder={t.nav?.search || "Search..."} className="w-full bg-slate-100 rounded-full py-2 pl-4 pr-10 outline-none focus:ring-2 focus:ring-teal-500" />
                    <Search className="absolute right-3 top-2.5 text-slate-400 w-5 h-5" />
                </div>

                <div className="flex items-center gap-4">
                    {/* Region Switcher */}
                    <div className="hidden lg:flex bg-slate-100 rounded-full p-1">
                        {Object.values(REGIONS).map(r => (
                            <button key={r.code} onClick={() => setRegion(r)} className={`px-3 py-1 text-xs font-bold rounded-full transition ${region.code === r.code ? 'bg-white shadow text-teal-700' : 'text-slate-500'}`}>{r.code}</button>
                        ))}
                    </div>

                    {/* Auth */}
                    {user ? (
                        <div className="flex items-center space-x-1 cursor-pointer" onClick={() => setView('wallet')}>
                            <User className="w-5 h-5 text-teal-700" />
                            <span className="text-xs font-bold text-slate-700">{t.nav?.hi} {user.displayName.toString().includes(" ") ? user.displayName.toString().split(" ")[0] : user.toString().displayName}</span>
                        </div>
                    ) : (
                        <button onClick={onAuthClick} className="text-sm font-bold text-slate-700 hover:text-teal-600">{t.nav?.login || "Login"}</button>
                    )}

                    <button onClick={toggleConcierge}><HelpCircle className="w-6 h-6 text-slate-500 hover:text-teal-600" /></button>

                    <button onClick={toggleCart} className="relative p-2 hover:bg-slate-100 rounded-full">
                        <ShoppingCart className="w-6 h-6 text-slate-700" />
                        {cartCount > 0 && <span className="absolute top-0 right-0 bg-teal-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>}
                    </button>
                </div>
            </div>
            
            {/* Nav Menu (Simplified - No Mega Menus) */}
            <div className="border-t">
                <div className="max-w-7xl mx-auto px-4 flex gap-6 overflow-x-auto no-scrollbar">
                    {/* DIRECT LINKS - No Hover Menus */}
                    <NavBtn label={t.menu?.prints || "Prints"} action={() => setView('standard_prints')} />
                    <NavBtn label={t.menu?.gifts || "Gifts"} action={() => setView('photo_gifts')} />
                    <NavBtn label={t.menu?.calendars || "Calendars"} action={() => setView('calendar_details')} />
                    <NavBtn label={t.menu?.deals || "Deals"} color="text-red-600" action={() => {}} />
                </div>
            </div>
        </header>
    );
};

const NavBtn = ({ label, action, color }) => (
    <button 
        onClick={action}
        className={`py-3 text-sm font-bold border-b-4 border-transparent hover:text-teal-600 hover:border-teal-500 transition text-slate-700 ${color || ''}`}
    >
        {label}
    </button>
);

export default Header;
