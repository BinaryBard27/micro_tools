import React, { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { UploadCloud, Download, ImageIcon, RefreshCcw } from 'lucide-react';

export default function ImageCompressor() {
  const [original, setOriginal] = useState(null);
  const [compressed, setCompressed] = useState(null);
  const [loading, setLoading] = useState(false);
  const [maxSize, setMaxSize] = useState(1);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setOriginal({ file, url: URL.createObjectURL(file) });
      setCompressed(null);
    }
  };

  const compress = async () => {
    if (!original) return;
    setLoading(true);
    try {
      const blob = await imageCompression(original.file, { maxSizeMB: maxSize, maxWidthOrHeight: 1920 });
      setCompressed({ file: blob, url: URL.createObjectURL(blob) });
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Card */}
        <div className="space-y-6">
          <div 
            onClick={() => document.getElementById('img-up').click()}
            className="group relative h-64 border-2 border-dashed border-slate-800 rounded-3xl bg-slate-900/50 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 hover:bg-slate-900 transition-all"
          >
            <div className={`p-4 rounded-2xl bg-slate-800 text-slate-400 group-hover:text-indigo-400 group-hover:scale-110 transition-all ${original ? 'hidden' : ''}`}>
              <UploadCloud className="w-12 h-12" />
            </div>
            {original ? (
               <img src={original.url} className="absolute inset-0 w-full h-full object-contain p-4 opacity-50 group-hover:opacity-80 transition-opacity" />
            ) : (
                <span className="mt-4 text-slate-500 font-medium tracking-wide">Select image to compress</span>
            )}
            <input type="file" id="img-up" accept="image/*" hidden onChange={handleUpload} />
          </div>

          {original && (
            <div className="bg-slate-850 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
               <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Compression Target</span>
                  <span className="text-indigo-400 font-mono">{maxSize}MB</span>
               </div>
               <input 
                 type="range" min="0.1" max="5" step="0.1" value={maxSize} 
                 onChange={(e) => setMaxSize(Number(e.target.value))}
                 className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
               />
               <button 
                  onClick={compress} disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all"
               >
                 {loading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : 'Compress Image Now'}
               </button>
            </div>
          )}
        </div>

        {/* Output Card */}
        <div className="bg-[#0f172a] border border-slate-800 rounded-3xl p-6 flex flex-col min-h-[400px]">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-white font-bold flex items-center gap-2">
                 <Download className="w-5 h-5 text-emerald-400" />
                 Result
              </h3>
              {compressed && (
                <span className="text-[10px] px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-bold">
                  -{Math.round((1 - compressed.file.size/original.file.size)*100)}% SAVED
                </span>
              )}
           </div>
           
           <div className="flex-1 flex items-center justify-center bg-slate-900/30 rounded-2xl border border-slate-800/50 mb-6 overflow-hidden">
               {compressed ? (
                 <img src={compressed.url} className="max-w-full max-h-full object-contain p-4" />
               ) : (
                 <div className="text-slate-600 text-center space-y-2 opacity-50">
                    <ImageIcon className="w-12 h-12 mx-auto" />
                    <p className="text-sm">Processed preview will appear here</p>
                 </div>
               )}
           </div>

           {compressed && (
             <button 
                onClick={() => {
                   const a = document.createElement('a'); a.href = compressed.url; a.download = `minified_${original.file.name}`; a.click();
                }}
                className="w-full flex items-center justify-center gap-3 py-4 border-2 border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 font-bold rounded-2xl transition-all"
             >
                Download Minified Image
             </button>
           )}
        </div>
      </div>
    </div>
  );
}
