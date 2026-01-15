import React, { useState, useEffect } from 'react';
import { Upload, Trash2, CheckCircle, Image as ImageIcon, AlertTriangle, Crop, ZoomIn, X, Info } from 'lucide-react';

// --- 1. IndexedDB Utility (Unchanged) ---
const DB_NAME = 'PhotoPrintApp_DB';
const STORE_NAME = 'draft_photos';

const PhotoDB = {
    init: () => {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = (e) => reject(e);
        });
    },
    savePhoto: async (photoObj) => {
        const db = await PhotoDB.init();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).put({ id: photoObj.id, file: photoObj.file });
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject();
        });
    },
    getPhotos: async () => {
        const db = await PhotoDB.init();
        return new Promise((resolve) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const request = tx.objectStore(STORE_NAME).getAll();
            request.onsuccess = () => resolve(request.result);
        });
    },
    deletePhoto: async (id) => {
        const db = await PhotoDB.init();
        return new Promise((resolve) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).delete(id);
            tx.oncomplete = () => resolve();
        });
    }
};

// --- Translations & Config ---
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
        noPhotos: "No photos uploaded yet. Your draft is saved automatically.",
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
        printTitle: "Print",
        matte: "Matte",
        retouch: "Retouch",
        n_retouch: "No Retouch",
        glossy: "Glossy"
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
        noPhotos: "Henüz fotoğraf yüklenmedi. Taslağınız otomatik kaydedilir.",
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
        printTitle: "Baskı",
        matte: "Mat",
        retouch: "Rutuş",
        n_retouch: "Rutuşsuz",
        glossy: "Parklak",
    }
};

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
    const lang = (region && region.code === 'TR') ? 'tr' : 'en';
    const t = UI_TEXT[lang];

    // Initialize Settings from LocalStorage
    const [selectedCategory, setSelectedCategory] = useState(() => localStorage.getItem('print_category') || 'standard');
    const [selectedMatte, setSelectedMatte] = useState(() => localStorage.getItem('print_matte') === 'true'); // Fixed boolean retrieval
    const [selectedSizeId, setSelectedSizeId] = useState(() => localStorage.getItem('print_size') || '10x15');
    const [selectedRetouch, setSelectedRetouch] = useState(() => localStorage.getItem('print_size') || '10x15');

    const [files, setFiles] = useState([]);
    const [editingFile, setEditingFile] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const currentSize = [...PRINT_SIZES.standard, ...PRINT_SIZES.special].find(s => s.id === selectedSizeId);

    // --- 2. Load Data on Mount ---
    useEffect(() => {
        const loadSavedData = async () => {
            const savedMeta = JSON.parse(localStorage.getItem('print_files_meta') || '[]');

            if (savedMeta.length === 0) {
                setIsLoading(false);
                return;
            }

            const savedBlobs = await PhotoDB.getPhotos();

            const rehydratedFiles = savedMeta.map(meta => {
                const blobData = savedBlobs.find(b => b.id === meta.id);
                if (blobData) {
                    return {
                        ...meta,
                        file: blobData.file,
                        url: URL.createObjectURL(blobData.file) // Re-generate URL
                    };
                }
                return null;
            }).filter(Boolean);

            setFiles(rehydratedFiles);
            setIsLoading(false);
        };
        loadSavedData();
    }, []);

    // --- 3. Save Settings to LocalStorage on Change ---
    useEffect(() => {
        localStorage.setItem('print_category', selectedCategory);
        localStorage.setItem('print_matte', selectedMatte);
        localStorage.setItem('print_retouch', selectedRetouch);
        localStorage.setItem('print_size', selectedSizeId);
    }, [selectedCategory, selectedMatte, selectedRetouch, selectedSizeId]); // Added selectedMatte to deps

    // --- 4. Save File Metadata to LocalStorage on Change ---
    useEffect(() => {
        if (isLoading) return;
        const metaData = files.map(({ file, url, ...meta }) => meta);
        localStorage.setItem('print_files_meta', JSON.stringify(metaData));
    }, [files, isLoading]);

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

    const handleFileUpload = async (e) => {
        if (!e.target.files) return;

        const newFiles = Array.from(e.target.files).map(file => ({
            id: Math.random().toString(36).substr(2, 9),
            file,
            url: URL.createObjectURL(file),
            width: 0,
            height: 0,
            crop: { x: 0, y: 0, scale: 1 },
            quality: 'unknown'
        }));

        for (const f of newFiles) {
            await PhotoDB.savePhoto({ id: f.id, file: f.file });

            const img = new Image();
            img.onload = () => {
                setFiles(prev => prev.map(item => {
                    if (item.id === f.id) {
                        return {
                            ...item,
                            width: img.width,
                            height: img.height,
                            quality: checkQuality(img.width, img.height, currentSize)
                        };
                    }
                    return item;
                }));
            };
            img.src = f.url;
        }

        setFiles(prev => [...prev, ...newFiles]);
    };

    const removeFile = async (id) => {
        await PhotoDB.deletePhoto(id);
        setFiles(files.filter(f => f.id !== id));
    };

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
            title: `${t.printTitle} ${currentSize.label} (${selectedMatte ? t.matte : t.glossy})`,
            desc: `${files.length} photos`,
            priceUSD: totalPrice,
            img: files[0].url
        };
        onAddToCart(item);
    };

    return (
        // Added dark:bg-slate-900 to container
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 px-4 font-sans transition-colors duration-300">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* --- Settings Sidebar --- */}
                <div className="lg:col-span-4 space-y-6">
                    {/* Added dark:bg-slate-800 dark:border-slate-700 */}
                    <div
                        className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 sticky top-24 transition-colors">
                        {/* Added dark:text-white */}
                        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 border-b dark:border-slate-700 pb-4">{t.settingsTitle}</h2>

                        {/* Tab Switcher */}
                        {/* Added dark:bg-slate-700 */}
                        <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl mb-6 transition-colors">
                            <button
                                onClick={() => setSelectedCategory('standard')}
                                // Added dark states for buttons
                                className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition 
                                ${selectedCategory === 'standard'
                                    ? 'bg-white dark:bg-slate-600 shadow text-teal-700 dark:text-teal-400'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                            >
                                {t.tabStandard}
                            </button>
                            <button
                                onClick={() => setSelectedCategory('special')}
                                className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition 
                                ${selectedCategory === 'special'
                                    ? 'bg-white dark:bg-slate-600 shadow text-teal-700 dark:text-teal-400'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                            >
                                {t.tabSpecial}
                            </button>
                        </div>

                        <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl mb-6 transition-colors">
                            <button
                                onClick={() => setSelectedMatte(true)}
                                // Added dark states for buttons
                                className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition 
                                ${selectedMatte
                                    ? 'bg-white dark:bg-slate-600 shadow text-teal-700 dark:text-teal-400'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                            >
                                {t.matte}
                            </button>
                            <button
                                onClick={() => setSelectedMatte(false)}
                                className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition 
                                ${!selectedMatte
                                    ? 'bg-white dark:bg-slate-600 shadow text-teal-700 dark:text-teal-400'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                            >
                                {t.glossy}
                            </button>
                        </div>


                        <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl mb-6 transition-colors">
                            <button
                                onClick={() => setSelectedRetouch(true)}
                                // Added dark states for buttons
                                className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition 
                                ${selectedRetouch
                                    ? 'bg-white dark:bg-slate-600 shadow text-teal-700 dark:text-teal-400'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                            >
                                {t.retouch}
                            </button>
                            <button
                                onClick={() => setSelectedRetouch(false)}
                                className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition 
                                ${!selectedRetouch
                                    ? 'bg-white dark:bg-slate-600 shadow text-teal-700 dark:text-teal-400'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                            >
                                {t.n_retouch}
                            </button>
                        </div>
                        {/* Sizes Grid */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            {PRINT_SIZES[selectedCategory].map(s => (
                                <button
                                    key={s.id}
                                    onClick={() => handleSizeChange(s.id)}
                                    // Added dark:border-slate-600 dark:hover:border-slate-500
                                    // And dark:bg-teal-900/30 for selected state
                                    className={`p-3 rounded-xl border-2 text-center transition relative 
                                    ${selectedSizeId === s.id
                                        ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/30 text-teal-800 dark:text-teal-300'
                                        : 'border-slate-100 dark:border-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-500'}`}
                                >
                                    <div className="font-bold">{s.w} x {s.h}</div>
                                    <div
                                        className={`text-xs mt-1 ${selectedSizeId === s.id ? 'text-teal-600 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'}`}>{s.price} {region?.symbol}</div>
                                    {selectedSizeId === s.id && <div
                                        className="absolute top-[-8px] right-[-8px] bg-teal-500 text-white rounded-full p-1">
                                        <CheckCircle size={12}/></div>}
                                </button>
                            ))}
                        </div>

                        {/* Add to Cart Area */}
                        <div className="border-t dark:border-slate-700 pt-4">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-slate-600 dark:text-slate-400">{t.countLabel}</span>
                                <span className="font-bold dark:text-white">{files.length}</span>
                            </div>
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-slate-800 dark:text-white font-bold text-lg">{t.totalLabel}</span>
                                <span
                                    className="text-2xl font-bold text-teal-600 dark:text-teal-400">{calculatePrice(files.length, currentSize, selectedMatte, selectedRetouch)} {region?.symbol}</span>
                            </div>
                            <button
                                onClick={handleAddToCart}
                                disabled={files.length === 0}
                                // Updated button to pop more in dark mode
                                className="w-full bg-slate-900 dark:bg-teal-600 text-white py-4 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-teal-500 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                            >
                                <CheckCircle size={20}/> {t.addToCart}
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- Upload & Gallery Area --- */}
                <div className="lg:col-span-8">
                    {/* Added dark:bg-slate-800 dark:border-slate-700 */}
                    <div
                        className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 min-h-[600px] transition-colors">

                        {/* Upload Box */}
                        {/* Added dark:border-slate-600 dark:hover:bg-slate-700/50 */}
                        <div
                            className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl p-10 text-center hover:bg-slate-50 dark:hover:bg-slate-700/30 transition cursor-pointer relative mb-8 group">
                            <input type="file" multiple accept="image/*" onChange={handleFileUpload}
                                   className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"/>
                            {/* Added dark:bg-teal-900/30 dark:text-teal-400 */}
                            <div
                                className="w-16 h-16 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
                                <Upload size={32}/>
                            </div>
                            {/* Added dark:text-slate-200 */}
                            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2">{t.dropTitle}</h3>
                            <p className="text-slate-400">{t.dropSub}</p>
                        </div>

                        {/* Loading State */}
                        {isLoading ? (
                            <div className="text-center py-20 text-slate-400">Restoring your photos...</div>
                        ) : (
                            /* Photos Grid */
                            files.length > 0 ? (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {files.map((file, idx) => (
                                        // Added dark:bg-slate-700 dark:border-slate-600
                                        <div key={file.id} className="relative group bg-slate-100 dark:bg-slate-700 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-600 transition-colors">

                                            {/* --- FIX APPLIED HERE --- */}
                                            <div className="aspect-[1/1] overflow-hidden relative">
                                                {/* Replaced the background-image div with an actual img tag.
                                                    We use exactly the same CSS transform stack as the CropModal:
                                                    translate(-50%, -50%) -> translate(x, y) -> scale(s)
                                                */}
                                                <img
                                                    src={file.url}
                                                    alt="preview"
                                                    className="absolute pointer-events-none" // max-w-none 
                                                    style={{
                                                        top: '50%',
                                                        left: '50%',
                                                        // The correct transform order to match the modal
                                                        transform: `translate(-50%, -50%) translate(${file.crop.x}px, ${file.crop.y}px) scale(${file.crop.scale})`,
                                                        minWidth: '100%',
                                                        minHeight: '100%',
                                                        objectFit: 'cover'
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
                                            {/* --- END FIX --- */}

                                            {/* Photo Footer Stats */}
                                            {/* Added dark:bg-slate-900 dark:text-slate-400 */}
                                            <div className="p-3 bg-white dark:bg-slate-900 flex justify-between items-center text-xs relative z-20 transition-colors">
                                                <span className="text-slate-500 dark:text-slate-400 truncate max-w-[80px]">Photo {idx + 1}</span>
                                                {file.quality === 'good' && <span className="text-green-600 dark:text-green-400 flex items-center gap-1 font-bold"><CheckCircle size={12}/> {t.qualityGood}</span>}
                                                {file.quality === 'low' && <span className="text-orange-500 dark:text-orange-400 flex items-center gap-1 font-bold"><AlertTriangle size={12}/> {t.qualityLow}</span>}
                                                {file.quality === 'bad' && <span className="text-red-600 dark:text-red-400 flex items-center gap-1 font-bold animate-pulse"><AlertTriangle size={12}/> {t.qualityBad}</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-20 opacity-40">
                                    {/* Added dark:text-slate-600 */}
                                    <ImageIcon size={64} className="mx-auto mb-4 text-slate-300 dark:text-slate-600"/>
                                    <p className="dark:text-slate-400">{t.noPhotos}</p>
                                </div>
                            )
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

    const handleMouseUp = () => setIsDragging(false);

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            {/* Added dark:bg-slate-800 */}
            <div className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                {/* Added dark:border-slate-700 */}
                <div className="px-6 py-4 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center transition-colors">
                    {/* Added dark:text-white */}
                    <h3 className="font-bold text-lg text-slate-800 dark:text-white">{t.modalTitle} ({targetSize.label})</h3>
                    {/* Added dark:text-slate-400 dark:hover:text-white */}
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition"><X size={24}/></button>
                </div>

                {/* Canvas Area (Kept dark for neutral editing) */}
                <div className="flex-1 bg-[#0f172a] relative overflow-hidden flex items-center justify-center p-8 select-none"
                     onMouseMove={handleMouseMove}
                     onMouseUp={handleMouseUp}
                     onMouseLeave={handleMouseUp}
                     style={{ minHeight: '400px' }}
                >
                    <div
                        className="relative overflow-hidden shadow-[0_0_0_9999px_rgba(0,0,0,0.7)]"
                        style={{
                            aspectRatio: `${targetSize.w}/${targetSize.h}`,
                            width: aspectRatio > 1 ? '100%' : 'auto',
                            height: aspectRatio <= 1 ? '100%' : 'auto',
                            maxHeight: '50vh',
                            maxWidth: '100%',
                            boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.7)'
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
                                // This is the transform stack we matched in the main grid
                                transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />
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

                {/* Footer Controls */}
                {/* Added dark:bg-slate-800 dark:border-slate-700 */}
                <div className="px-8 py-6 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 transition-colors">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4 flex-1 mr-8">
                            {/* Added dark:text-slate-400 */}
                            <span className="text-sm font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap flex items-center gap-2"><ZoomIn size={18}/> {t.zoomLabel}</span>
                            {/* Added dark:bg-slate-600 for slider track */}
                            <input
                                type="range"
                                min="1"
                                max="3"
                                step="0.1"
                                value={scale}
                                onChange={(e) => setScale(parseFloat(e.target.value))}
                                className="w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer accent-teal-600"
                            />
                        </div>
                        <div className="flex-shrink-0">
                            {qualityStatus === 'bad' && <span className="text-red-600 dark:text-red-400 font-bold text-sm flex items-center gap-2 animate-pulse"><AlertTriangle size={18}/> {t.warnBad}</span>}
                            {qualityStatus === 'low' && <span className="text-orange-500 dark:text-orange-400 font-bold text-sm flex items-center gap-2"><Info size={18}/> {t.warnLow}</span>}
                            {qualityStatus === 'good' && <span className="text-teal-600 dark:text-teal-400 font-bold text-sm flex items-center gap-2"><CheckCircle size={18}/> {t.warnGood}</span>}
                        </div>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                        {/* Added dark:text-slate-400 dark:hover:text-white */}
                        <button onClick={onClose} className="text-slate-500 font-bold hover:text-slate-800 dark:text-slate-400 dark:hover:text-white px-6 py-2 transition">{t.btnCancel}</button>
                        {/* Added dark:bg-teal-600 dark:hover:bg-teal-500 */}
                        <button onClick={() => onSave(file.id, { x: pos.x, y: pos.y, scale })} className="bg-teal-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500 shadow-md transition transform active:scale-95">{t.btnSave}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};


const calculatePrice = (amount, size, matte, retouch) => {
    let price = (amount * size.price);
    if (retouch) {
        price = 80 * amount + price
    }
    console.log(price);
    return price;
}

export default StandardPrintsPage;