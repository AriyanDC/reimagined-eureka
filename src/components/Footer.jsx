import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail, MapPin } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';

const Footer = ({ region }) => {
  const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].footer;
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div><h3 className="text-white font-bold text-xl mb-6">Pixel<span className="text-teal-500">Bridge</span></h3><p className="text-sm leading-relaxed mb-6">The next generation of printing and digital design services.</p><div className="flex space-x-4"><Facebook className="w-5 h-5 cursor-pointer"/><Instagram className="w-5 h-5 cursor-pointer"/><Twitter className="w-5 h-5 cursor-pointer"/><Linkedin className="w-5 h-5 cursor-pointer"/></div></div>
        <div><h4 className="text-white font-bold mb-4">Company</h4><ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-teal-400">{t.about}</a></li><li><a href="#" className="hover:text-teal-400">{t.careers}</a></li><li><a href="#" className="hover:text-teal-400">{t.blog}</a></li></ul></div>
        <div><h4 className="text-white font-bold mb-4">Support</h4><ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-teal-400">{t.help}</a></li><li><a href="#" className="hover:text-teal-400">{t.shipping}</a></li><li><a href="#" className="hover:text-teal-400">{t.returns}</a></li></ul></div>
        <div><h4 className="text-white font-bold mb-4">{t.contact}</h4><ul className="space-y-3 text-sm"><li className="flex items-center"><Phone className="w-4 h-4 mr-2"/> +90 (212) 555-0123</li><li className="flex items-center"><Mail className="w-4 h-4 mr-2"/> support@pixelbridge.com</li><li className="flex items-center"><MapPin className="w-4 h-4 mr-2"/> Istanbul, Türkiye</li></ul></div>
      </div>
      <div className="border-t border-slate-800 pt-8 mt-8 text-center text-xs text-slate-500">© 2024 PixelBridge. {t.rights}</div>
    </footer>
  );
};
export default Footer;