import React, { useState } from 'react';
import { Upload, Trash2, CheckCircle, Image as ImageIcon, AlertTriangle, Crop, ZoomIn, X, Info } from 'lucide-react';

// --- Local Translations (EN/TR Only) ---
const UI_TEXT = {
    en: {
        settingsTitle: "Print Settings",
        tabStandard: "Standard Sizes",
        tabSpecial: "Special Sizes (Square)",
        countLabel: "Photo Count:",
        totalLabel: "Total:",
        addToCart: "Add to Cart",
        dropTitle: "Drop your photos here",
        dropSub: "or click to select (JPG, PNG)",
        noPhotos: "No photos uploaded yet",
        btnCrop: "Crop / Adjust",
        qualityGood: "Excellent quality",
        qualityLow: "Medium quality",
        qualityBad: "Low quality",
        modalTitle: "Adjust Crop",
        zoomLabel: "Zoom:",
        warnBad: "Low Resolution",
        warnLow: "Average Quality",
        warnGood: "Excellent Quality",
        btnCancel: "Cancel",
        btnSave: "Confirm & Save",
        printTitle: "Print"
    },
    tr: {
        settingsTitle: "Baskı Ayarları",
        tabStandard: "Standart Boyutlar",
        tabSpecial: "Özel Boyutlar (Kare)",
        countLabel: "Fotoğraf Sayısı:",
        totalLabel: "Toplam:",
        addToCart: "Sepete Ekle",
        dropTitle: "Fotoğrafları buraya sürükleyin",
        dropSub: "veya seçmek için tıklayın (JPG, PNG)",
        noPhotos: "Henüz fotoğraf yüklenmedi",
        btnCrop: "Kırp / Düzenle",
        qualityGood: "Mükemmel kalite",
        qualityLow: "Orta kalite",
        qualityBad: "Düşük kalite",
        modalTitle: "Kırpma Ayarı",
        zoomLabel: "Yakınlaştır:",
        warnBad: "Düşük Çözünürlük",
        warnLow: "Orta Kalite",
        warnGood: "Mükemmel Kalite",
        btnCancel: "İptal",
        btnSave: "Onayla ve Kaydet",
        printTitle: "Baskı"
    }
};

// --- Sizes Configuration ---
const PRINT_SIZES = {
    standard: [
        { id: '10x15', label: '10x15 cm', w: 10, h: 15, price: 5.00 },
        { id: '13x18', label: '13x18 cm', w: 13, h: 18, price: 8.00 },
        { id: '15x21', label: '15x21 cm', w: 15, h: 21, price: 12.00 },
        { id: '18x24', label: '18x24 cm', w: 18, h: 24, price: 18.00 },
        { id: '20x25', label: '20x25 cm', w: 20, h: 25, price: 22.00 },
        { id: '20x30', label: '20x30 cm', w: 20, h: 30, price: 25.00 },
        { id: '24x30', label: '24x30 cm', w: 24, h: 30, price: 35.00 },
        { id: '30x40', label: '30x40 cm', w: 30, h: 40, price: 50.00 },
    ],
    special: [
        { id: '5x5', label: '5x5 cm', w: 5, h: 5, price: 4.00 },
        { id: '7x7', label: '7x7 cm', w: 7, h: 7, price: 6.00 },
        { id: '8x8', label: '8x8 cm', w: 8, h: 8, price: 7.00 },
        { id: '9x9', label: '9x9 cm', w: 9, h: 9, price: 9.00 },
    ]
};

const StandardPrintsPage = ({ region, onAddToCart }) => {
    // Determine Language (Default to EN if not TR)
    const lang = (region && region.code === 'TR') ? 'tr' : 'en';
    const t = UI_TEXT[lang];

    const [selectedCategory, setSelectedCategory] = useState('standard');
    const [selectedSizeId, setSelectedSizeId] = useState('10x15');
    const [files, setFiles] = useState([]);
    const [editingFile, setEditingFile] = useState(null);

    const currentSize = [...PRINT_SIZES.standard, ...PRINT_SIZES.special].find(s => s.id === selectedSizeId);

    const handleFileUpload = (e) => {
        if (!e.target.files) return;
        const newFiles = Array.from(e.target.files).map(file => ({
            id: Math.random().toString(36),
            file,
            url: URL.createObjectURL(file),
            width: 0,
            height: 0,
            crop: { x: 0, y: 0, scale: 1 },
            quality: 'unknown'
        }));
        
        newFiles.forEach(f => {
            const img = new Image();
            img.onload = () => {
                setFiles(prev => prev.map(item => {
                    if (item.id === f.id) {
                        return { ...item, width: img.width, height: img.height, quality: checkQuality(img.width, img.height, currentSize) };
                    }
                    return item;
                }));
            };
            img.src = f.url;
        });

        setFiles(prev => [...prev, ...newFiles]);
    };
    const checkQuality = (imgW, imgH, sizeObj, scale = 1) => {
        const widthInInches = sizeObj.w / 2.54;
        const heightInInches = sizeObj.h / 2.54;
        const effectiveDPI = Math.min(
            (imgW / scale) / widthInInches,
            (imgH / scale) / heightInInches
        );

        if (effectiveDPI < 100) return 'bad';
        if (effectiveDPI < 150) return 'low';
        return 'good';
    };

    const removeFile = (id) => setFiles(files.filter(f => f.id !== id));

    const handleUpdateCrop = (fileId, newCrop) => {
        setFiles(prev => prev.map(f => {
            if (f.id === fileId) {
                const newQuality = checkQuality(f.width, f.height, currentSize, newCrop.scale);
                return { ...f, crop: newCrop, quality: newQuality };
            }
            return f;
        }));
        setEditingFile(null);
    };
    
    const handleSizeChange = (newSizeId) => {
        setSelectedSizeId(newSizeId);
        const newSizeObj = [...PRINT_SIZES.standard, ...PRINT_SIZES.special].find(s => s.id === newSizeId);
        
        setFiles(prev => prev.map(f => ({
            ...f,
            crop: { x: 0, y: 0, scale: 1 },
            quality: checkQuality(f.width, f.height, newSizeObj, 1)
        })));
    };

    const handleAddToCart = () => {
        if (files.length === 0) return;
        const totalPrice = files.length * currentSize.price;
        
        const item = {
            id: 'print_' + Date.now(),
            title: `${t.printTitle} ${currentSize.label}`,
            desc: `${files.length} photos`,
            priceUSD: totalPrice,
            img: files[0].url
        };
        onAddToCart(item);
    };

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 font-sans">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* --- Settings Sidebar --- */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
                        <h2 className="text-xl font-bold text-slate-800 mb-6 border-b pb-4">{t.settingsTitle}</h2>
                        
                        {/* Tab Switcher */}
                        <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
                            <button 
                                onClick={() => setSelectedCategory('standard')}
                                className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition ${selectedCategory === 'standard' ? 'bg-white shadow text-teal-700' : 'text-slate-500'}`}
                            >
                                {t.tabStandard}
                            </button>
                            <button 
                                onClick={() => setSelectedCategory('special')}
                                className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition ${selectedCategory === 'special' ? 'bg-white shadow text-teal-700' : 'text-slate-500'}`}
                            >
                                {t.tabSpecial}
                            </button>
                        </div>

                        {/* Sizes Grid */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            {PRINT_SIZES[selectedCategory].map(s => (
                                <button
                                    key={s.id}
                                    onClick={() => handleSizeChange(s.id)}
                                    className={`p-3 rounded-xl border-2 text-center transition relative ${selectedSizeId === s.id ? 'border-teal-500 bg-teal-50 text-teal-800' : 'border-slate-100 hover:border-slate-300'}`}
                                >
                                    <div className="font-bold">{s.w} x {s.h}</div>
                                    <div className="text-xs text-slate-500 mt-1">{s.price} {region?.symbol}</div>
                                    {selectedSizeId === s.id && <div className="absolute top-[-8px] right-[-8px] bg-teal-500 text-white rounded-full p-1"><CheckCircle size={12}/></div>}
                                </button>
                            ))}
                        </div>

                        {/* Add to Cart Area */}
                        <div className="border-t pt-4">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-slate-600">{t.countLabel}</span>
                                <span className="font-bold">{files.length}</span>
                            </div>
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-slate-800 font-bold text-lg">{t.totalLabel}</span>
                                <span className="text-2xl font-bold text-teal-600">{(files.length * currentSize.price).toFixed(2)} {region?.symbol}</span>
                            </div>
                            <button 
                                onClick={handleAddToCart}
                                disabled={files.length === 0}
                                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <CheckCircle size={20}/> {t.addToCart}
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- Upload & Gallery Area --- */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 min-h-[600px]">
                        
                        {/* Upload Box */}
                        <div className="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center hover:bg-slate-50 transition cursor-pointer relative mb-8 group">
                            <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                            <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
                                <Upload size={32}/>
                            </div>
                            <h3 className="text-xl font-bold text-slate-700 mb-2">{t.dropTitle}</h3>
                            <p className="text-slate-400">{t.dropSub}</p>
                        </div>

                        {/* Photos Grid */}
                        {files.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {files.map((file, idx) => (
                                    <div key={file.id} className="relative group bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                        <div className="aspect-[1/1] overflow-hidden relative">
                                            {/* Preview: Adjusted to match Crop Modal Logic */}
                                            <div 
                                                className="w-full h-full absolute top-1/2 left-1/2"
                                                style={{
                                                    backgroundImage: `url(${file.url})`,
                                                    backgroundPosition: 'center',
                                                    backgroundSize: 'cover',
                                                    // This preview is simplified. The modal shows the real crop.
                                                    // Applying the crop visually here requires a container shift:
                                                    transform: `translate(-50%, -50%) scale(${file.crop.scale}) translate(${file.crop.x}px, ${file.crop.y}px)`,
                                                    width: '100%',
                                                    height: '100%'
                                                }}
                                            />
                                            
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-2 z-10">
                                                <button onClick={() => setEditingFile(file)} className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-xs md:text-sm flex items-center gap-2 hover:bg-teal-50">
                                                    <Crop size={16}/> {t.btnCrop}
                                                </button>
                                                <button onClick={() => removeFile(file.id)} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600">
                                                    <Trash2 size={16}/>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Info Bar */}
                                        <div className="p-3 bg-white flex justify-between items-center text-xs relative z-20">
                                            <span className="text-slate-500 truncate max-w-[80px]">{file.name}</span>
                                            {file.quality === 'good' && <span className="text-green-600 flex items-center gap-1 font-bold"><CheckCircle size={12}/> {t.qualityGood}</span>}
                                            {file.quality === 'low' && <span className="text-orange-500 flex items-center gap-1 font-bold"><AlertTriangle size={12}/> {t.qualityLow}</span>}
                                            {file.quality === 'bad' && <span className="text-red-600 flex items-center gap-1 font-bold animate-pulse"><AlertTriangle size={12}/> {t.qualityBad}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 opacity-40">
                                <ImageIcon size={64} className="mx-auto mb-4 text-slate-300"/>
                                <p>{t.noPhotos}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* --- Crop Modal --- */}
            {editingFile && (
                <CropModal 
                    file={editingFile} 
                    targetSize={currentSize} 
                    onSave={handleUpdateCrop} 
                    onClose={() => setEditingFile(null)}
                    t={t}
                />
            )}
        </div>
    );
};

// --- Updated Crop Modal ---
const CropModal = ({ file, targetSize, onSave, onClose, t }) => {
    const [scale, setScale] = useState(file.crop.scale || 1);
    const [pos, setPos] = useState({ x: file.crop.x || 0, y: file.crop.y || 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    
    const aspectRatio = targetSize.w / targetSize.h;
    
    // Quality check
    const widthInInches = targetSize.w / 2.54;
    const effectiveDPI = (file.width / scale) / widthInInches;
    let qualityStatus = 'good';
    if (effectiveDPI < 100) qualityStatus = 'bad';
    else if (effectiveDPI < 150) qualityStatus = 'low';

    const handleMouseDown = (e) => {
        console.log(file.url, file.width, file.height);

        setIsDragging(true);
        setDragStart({ x: e.clientX - pos.x, y: e.clientY - pos.y });
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        setPos({
            x: e.clientX - dragStart.x,
            y: e.clientY - dragStart.y
        });
    };
    console.log("File: " + file.url);
    const handleMouseUp = () => setIsDragging(false);

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-xl w-full max-w-2xl overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                {/* 1. Header */}
                <div className="px-6 py-4 bg-white border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-800">{t.modalTitle} ({targetSize.label})</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 transition"><X size={24}/></button>
                </div>

                {/* 2. Dark Workspace */}
                <div className="flex-1 bg-[#0f172a] relative overflow-hidden flex items-center justify-center p-8 select-none"
                     onMouseMove={handleMouseMove}
                     onMouseUp={handleMouseUp}
                     onMouseLeave={handleMouseUp}
                     style={{ minHeight: '400px' }}
                >
                    {/* The Crop Area */}
                    <div
                        className="relative overflow-hidden shadow-[0_0_0_9999px_rgba(0,0,0,0.7)]"
                        style={{
                            aspectRatio: `${targetSize.w}/${targetSize.h}`,
                            width: aspectRatio > 1 ? '100%' : 'auto',
                            height: aspectRatio <= 1 ? '100%' : 'auto',
                            maxHeight: '50vh',
                            maxWidth: '100%',
                            boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.7)' // The dark overlay effect
                        }}
                    >
                        <img
                            src={file.url}
                            alt="Crop Preview"
                            draggable={false}
                            onMouseDown={handleMouseDown}
                            className="absolute cursor-move select-none"
                            style={{
                                position: 'relative',
                                top: '50%',
                                left: '50%',
                                transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />


                        {/* Subtle Grid */}
                        <div className="absolute inset-0 grid grid-cols-3 pointer-events-none opacity-20">
                            <div className="border-r border-white/50 h-full"></div>
                            <div className="border-r border-white/50 h-full"></div>
                        </div>
                        <div className="absolute inset-0 grid grid-rows-3 pointer-events-none opacity-20">
                            <div className="border-b border-white/50 w-full"></div>
                            <div className="border-b border-white/50 w-full"></div>
                        </div>
                    </div>
                </div>

                {/* 3. Footer Controls */}
                <div className="px-8 py-6 bg-white border-t border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                        {/* Zoom Slider */}
                        <div className="flex items-center gap-4 flex-1 mr-8">
                        <span className="text-sm font-bold text-slate-500 whitespace-nowrap flex items-center gap-2"><ZoomIn size={18}/> {t.zoomLabel}</span>
                            <input 
                                type="range" 
                                min="1" 
                                max="3" 
                                step="0.1" 
                                value={scale} 
                                onChange={(e) => setScale(parseFloat(e.target.value))}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                            />
                        </div>

                        {/* Quality Indicator */}
                        <div className="flex-shrink-0">
                             {qualityStatus === 'bad' && <span className="text-red-600 font-bold text-sm flex items-center gap-2 animate-pulse"><AlertTriangle size={18}/> {t.warnBad}</span>}
                             {qualityStatus === 'low' && <span className="text-orange-500 font-bold text-sm flex items-center gap-2"><Info size={18}/> {t.warnLow}</span>}
                             {qualityStatus === 'good' && <span className="text-teal-600 font-bold text-sm flex items-center gap-2"><CheckCircle size={18}/> {t.warnGood}</span>}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-between items-center pt-2">
                        <button 
                            onClick={onClose} 
                            className="text-slate-500 font-bold hover:text-slate-800 px-6 py-2 transition"
                        >
                            {t.btnCancel}
                        </button>
                        <button 
                            onClick={() => onSave(file.id, { x: pos.x, y: pos.y, scale })} 
                            className="bg-teal-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-teal-700 shadow-md transition transform active:scale-95"
                        >
                            {t.btnSave}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StandardPrintsPage;