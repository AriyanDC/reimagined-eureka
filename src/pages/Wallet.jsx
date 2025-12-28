
import React, { useState } from 'react';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Clock, Plus } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const Wallet = ({ region }) => {
    const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].wallet;
    
    const transactions = [
        { id: 1, type: 'dep', amount: 500, date: '2023-10-24', status: 'Completed' },
        { id: 2, type: 'pur', amount: -125.50, date: '2023-10-25', status: 'Completed' },
        { id: 3, type: 'pur', amount: -45.00, date: '2023-10-26', status: 'Pending' },
    ];

    return (
        <div className="bg-slate-50 min-h-screen py-10">
            <div className="max-w-4xl mx-auto px-6 space-y-8">
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <div className="flex items-center gap-2 text-slate-400 mb-2 font-medium"><WalletIcon className="w-5 h-5"/> {t.title}</div>
                            <h1 className="text-5xl font-extrabold tracking-tight">1,240.50 <span className="text-2xl font-normal opacity-60">{region.symbol}</span></h1>
                            <p className="text-sm text-slate-400 mt-2">{t.balance}</p>
                        </div>
                        <div className="flex gap-4">
                            <button className="bg-teal-500 hover:bg-teal-400 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition shadow-lg shadow-teal-900/50"><Plus size={18}/> {t.topUp}</button>
                            <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold transition backdrop-blur-sm">{t.withdraw}</button>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-lg text-slate-800">{t.history}</h3>
                        <button className="text-sm text-teal-600 font-bold hover:underline">View All</button>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {transactions.map(tr => (
                            <div key={tr.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${tr.type === 'dep' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600'}`}>
                                        {tr.type === 'dep' ? <ArrowDownLeft size={20}/> : <ArrowUpRight size={20}/>}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">{t.trans[tr.type]}</h4>
                                        <div className="text-xs text-slate-500 flex items-center gap-1"><Clock size={12}/> {tr.date}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className={`font-bold text-lg ${tr.type === 'dep' ? 'text-green-600' : 'text-slate-900'}`}>{tr.type === 'dep' ? '+' : ''}{tr.amount} {region.symbol}</div>
                                    <div className="text-xs text-slate-400 font-medium uppercase">{tr.status}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Wallet;