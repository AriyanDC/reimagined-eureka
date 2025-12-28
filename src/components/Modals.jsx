import React, { useState, useEffect, useRef } from 'react';
import { X, Loader2, Send, RotateCw, Contrast, Save } from 'lucide-react';
import { TRANSLATIONS } from '../data/constants';
import { callGemini } from '../utils/api';

export const AuthModal = ({ isOpen, onClose, region, onLogin }) => {
  const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].auth;
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  if (!isOpen) return null;
  const handleSubmit = (e) => { e.preventDefault(); setLoading(true); setTimeout(() => { setLoading(false); onLogin({ id: '123', name: 'Demo User', avatar: 'https://i.pravatar.cc/150?img=68' }); onClose(); }, 1000); };
  return (
    <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl p-6 relative">
        <button onClick={onClose} className="absolute right-4 top-4"><X /></button>
        <h2 className="text-xl font-bold mb-6">{mode === 'login' ? t.loginTitle : t.signupTitle}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" placeholder={t.email} className="w-full border p-3 rounded-lg" required />
          <input type="password" placeholder={t.password} className="w-full border p-3 rounded-lg" required />
          <button disabled={loading} className="w-full bg-teal-600 text-white py-3 rounded-lg font-bold">{loading ? <Loader2 className="animate-spin mx-auto" /> : (mode === 'login' ? t.loginBtn : t.signupBtn)}</button>
        </form>
        <div className="text-center mt-4 text-sm text-teal-600 cursor-pointer" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>{mode === 'login' ? t.switchSignup : t.switchLogin}</div>
      </div>
    </div>
  );
};

export const AIConcierge = ({ isOpen, onClose, region }) => {
  const t = TRANSLATIONS[region.code === 'TR' ? 'tr' : 'en'].concierge;
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => { if (isOpen) setMessages([{ role: 'system', text: t.welcome }]); }, [isOpen, region]);
  const handleSend = async () => { if (!input.trim()) return; const msg = input; setInput(''); setMessages(p => [...p, {role: 'user', text: msg}]); setLoading(true); const res = await callGemini(msg, t.systemPrompt + ` Region: ${region.name}`); setMessages(p => [...p, {role: 'ai', text: res}]); setLoading(false); };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl h-[500px] flex flex-col shadow-2xl">
        <div className="p-4 bg-teal-600 text-white rounded-t-2xl flex justify-between"><span className="font-bold">{t.title}</span><button onClick={onClose}><X/></button></div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">{messages.map((m, i) => <div key={i} className={`p-2 rounded-lg max-w-[80%] text-sm ${m.role === 'user' ? 'bg-teal-100 self-end ml-auto' : 'bg-gray-100'}`}>{m.text}</div>)}{loading && <Loader2 className="animate-spin text-teal-600 m-4"/>}</div>
        <div className="p-4 border-t flex gap-2"><input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 border p-2 rounded" placeholder={t.placeholder}/><button onClick={handleSend} className="bg-teal-600 text-white p-2 rounded"><Send/></button></div>
      </div>
    </div>
  );
};

export const ImageEditorModal = ({ isOpen, onClose, image, onSave, t }) => {
    const canvasRef = useRef(null);
    const [rotation, setRotation] = useState(0);
    const [grayscale, setGrayscale] = useState(false);

    useEffect(() => {
        if (!isOpen || !image) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = image.url;
        img.crossOrigin = "anonymous";
        
        img.onload = () => {
            if (rotation % 180 === 90) { canvas.width = img.height; canvas.height = img.width; } else { canvas.width = img.width; canvas.height = img.height; }
            ctx.save();
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate((rotation * Math.PI) / 180);
            ctx.drawImage(img, -img.width / 2, -img.height / 2);
            ctx.restore();
            if (grayscale) {
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imageData.data;
                for (let i = 0; i < data.length; i += 4) {
                    const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
                    data[i] = avg;
                    data[i + 1] = avg;
                    data[i + 2] = avg;
                }
                ctx.putImageData(imageData, 0, 0);
            }
        };
    }, [image, rotation, grayscale, isOpen]);

    const handleSave = () => { if (canvasRef.current) { const dataUrl = canvasRef.current.toDataURL(); onSave(dataUrl); onClose(); setRotation(0); setGrayscale(false); } };
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-4 border-b flex justify-between items-center bg-slate-50"><h3 className="font-bold text-lg">{t.editorTitle}</h3><button onClick={onClose}><X className="text-slate-500 hover:text-red-500"/></button></div>
                <div className="flex-1 bg-slate-900 p-4 flex items-center justify-center overflow-hidden"><canvas ref={canvasRef} className="max-w-full max-h-[60vh] object-contain shadow-xl" /></div>
                <div className="p-4 border-t bg-white flex flex-wrap gap-4 justify-between items-center"><div className="flex gap-2"><button onClick={() => setRotation(r => r + 90)} className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-slate-50 text-slate-700"><RotateCw className="w-4 h-4"/> {t.rotate}</button><button onClick={() => setGrayscale(g => !g)} className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition ${grayscale ? 'bg-slate-800 text-white' : 'hover:bg-slate-50 text-slate-700'}`}><Contrast className="w-4 h-4"/> {t.grayscale}</button></div><div className="flex gap-2"><button onClick={onClose} className="px-6 py-2 text-slate-500 font-bold hover:bg-slate-100 rounded-lg">{t.cancel}</button><button onClick={handleSave} className="px-6 py-2 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 flex items-center gap-2"><Save className="w-4 h-4"/> {t.save}</button></div></div>
            </div>
        </div>
    );
};