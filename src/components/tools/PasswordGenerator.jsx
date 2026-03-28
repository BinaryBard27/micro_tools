import React, { useState, useEffect } from 'react';
import { RefreshCw, Copy, Check } from 'lucide-react';

export default function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let charset = '';
    if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeNumbers) charset += '0123456789';
    if (includeSymbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (charset === '') {
      setPassword('Select character types');
      return;
    }

    let newPassword = '';
    for (let i = 0; i < length; i++) {
      newPassword += charset[Math.floor(Math.random() * charset.length)];
    }
    setPassword(newPassword);
  };

  useEffect(() => {
    generatePassword();
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8 flex items-center justify-between">
          <div className="font-mono text-2xl break-all text-indigo-100 selection:bg-indigo-500/30">
            {password}
          </div>
          <div className="flex gap-2 ml-4">
            <button 
              onClick={generatePassword}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button 
              onClick={handleCopy}
              className={`p-2.5 rounded-xl transition-all flex items-center gap-2 ${
                copied ? 'bg-emerald-500/20 text-emerald-400' : 'bg-indigo-600 text-white hover:bg-indigo-500'
              }`}
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-slate-850/50 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-medium text-slate-300">
            <span>Password Length</span>
            <span className="text-indigo-400 font-mono text-base">{length}</span>
          </div>
          <input 
            type="range" min="4" max="64" value={length} 
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Uppercase', state: includeUppercase, setter: setIncludeUppercase },
            { label: 'Lowercase', state: includeLowercase, setter: setIncludeLowercase },
            { label: 'Numbers', state: includeNumbers, setter: setIncludeNumbers },
            { label: 'Symbols', state: includeSymbols, setter: setIncludeSymbols },
          ].map((opt) => (
            <label key={opt.label} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-800/50 cursor-pointer hover:bg-slate-800/80 transition-colors group">
              <input 
                type="checkbox" checked={opt.state} onChange={() => opt.setter(!opt.state)}
                className="w-4 h-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 bg-slate-900"
              />
              <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
