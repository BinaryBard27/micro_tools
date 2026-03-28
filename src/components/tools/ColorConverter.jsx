import React, { useState } from 'react';
import { Copy, Check, Palette } from 'lucide-react';

export default function ColorConverter() {
  const [hex, setHex] = useState('#6366f1');
  const [copied, setCopied] = useState('');

  const hexToRgb = (hex) => {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
      r = parseInt(hex[1] + hex[1], 16); g = parseInt(hex[2] + hex[2], 16); b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
      r = parseInt(hex.substring(1, 3), 16); g = parseInt(hex.substring(3, 5), 16); b = parseInt(hex.substring(5, 7), 16);
    }
    return `rgb(${r}, ${g}, ${b})`;
  };

  const rgbToHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) h = s = 0;
    else {
      let d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  };

  const sync = (val) => setHex(val);

  const rgb = hexToRgb(hex);
  const match = rgb.match(/\d+/g);
  const hsl = match ? rgbToHsl(parseInt(match[0]), parseInt(match[1]), parseInt(match[2])) : '';

  const handleCopy = (val, type) => {
    navigator.clipboard.writeText(val);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Color Preview */}
      <div className="relative h-48 rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
        <div className="absolute inset-0 transition-all duration-300" style={{ backgroundColor: hex }}></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
             <input type="color" value={hex.length === 7 ? hex : '#6366f1'} onChange={(e) => sync(e.target.value)} className="w-16 h-16 rounded-full cursor-pointer bg-transparent border-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'HEX', value: hex },
          { label: 'RGB', value: rgb },
          { label: 'HSL', value: hsl },
        ].map((item) => (
          <div key={item.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between hover:border-indigo-500/50 transition-all group">
             <div className="text-xs font-bold text-slate-500 uppercase mb-2 group-hover:text-indigo-400 transition-colors">{item.label}</div>
             <div className="flex items-center justify-between">
                <span className="font-mono text-indigo-100">{item.value}</span>
                <button onClick={() => handleCopy(item.value, item.label)} className="p-2 text-slate-500 hover:text-white transition-colors">
                  {copied === item.label ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
             </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-850/50 border border-slate-800 rounded-2xl p-6 flex items-center gap-4">
          <Palette className="text-indigo-400 w-8 h-8" />
          <div className="flex-1">
             <h4 className="text-white font-semibold">Native Selector</h4>
             <p className="text-sm text-slate-400">Use the browser color picker for precise selection</p>
          </div>
          <input 
            type="color" value={hex.length === 7 ? hex : '#6366f1'} 
            onChange={(e) => sync(e.target.value)}
            className="w-12 h-12 rounded cursor-pointer border-none bg-transparent active:scale-95 transition-transform"
          />
      </div>
    </div>
  );
}
