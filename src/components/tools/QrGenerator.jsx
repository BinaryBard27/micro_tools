import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Share2 } from 'lucide-react';

export default function QrGenerator() {
  const [text, setText] = useState('https://github.com');
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState('#ffffff');
  const [bgColor, setBgColor] = useState('#0f172a');
  const qrRef = useRef();

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector('canvas');
    if (canvas) {
      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = 'qrcode.png';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Configuration */}
      <div className="flex-1 w-full space-y-6">
        <div className="space-y-4">
          <label className="text-sm font-medium text-slate-300">QR Content (URL or Text)</label>
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type content here..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[120px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs text-slate-500 uppercase font-semibold">Foreground</label>
            <div className="flex gap-2">
              <input 
                type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)}
                className="w-full h-10 bg-slate-900 border border-slate-800 rounded-lg cursor-pointer transition-transform active:scale-95"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-slate-500 uppercase font-semibold">Background</label>
            <div className="flex gap-2">
              <input 
                type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-10 bg-slate-900 border border-slate-800 rounded-lg cursor-pointer transition-transform active:scale-95"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-2">
           <div className="flex justify-between text-sm text-slate-300">
             <span>Dimension</span>
             <span className="text-indigo-400 font-mono">{size}px</span>
           </div>
           <input 
             type="range" min="128" max="512" step="32" value={size} 
             onChange={(e) => setSize(Number(e.target.value))}
             className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
           />
        </div>

        <button 
          onClick={downloadQR}
          className="w-full flex items-center justify-center gap-3 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]"
        >
          <Download className="w-5 h-5" />
          Download PNG
        </button>
      </div>

      {/* Preview */}
      <div className="lg:w-[400px] w-full aspect-square flex items-center justify-center bg-slate-850/50 border border-slate-800 rounded-2xl relative group overflow-hidden">
        <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div ref={qrRef} className="p-8 rounded-2xl shadow-2xl transition-transform group-hover:scale-[1.02]" style={{ background: bgColor }}>
          <QRCodeCanvas 
            value={text || ' '} size={size > 300 ? 300 : size} // Limit preview size
            bgColor={bgColor} fgColor={fgColor} level="H" includeMargin={false}
          />
        </div>
      </div>
    </div>
  );
}
