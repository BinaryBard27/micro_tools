import { useState, useEffect } from 'react';
import { ArrowRight, Trash2, Copy, Check } from 'lucide-react';
import { processData } from '../utils/toolLogic';
import PasswordGenerator from './tools/PasswordGenerator';
import QrGenerator from './tools/QrGenerator';
import ColorConverter from './tools/ColorConverter';
import ImageCompressor from './tools/ImageCompressor';

export default function Workstation({ activeTool }) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  // Clear workstation when switching tools
  useEffect(() => {
    setInput('');
    setOutput('');
  }, [activeTool.id]);

  const handleClean = () => {
    const result = processData(activeTool.id, input);
    setOutput(result);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
  };

  const renderContent = () => {
    switch (activeTool.id) {
      case 'passgen': return <PasswordGenerator />;
      case 'qrgen': return <QrGenerator />;
      case 'colorconvert': return <ColorConverter />;
      case 'imagecompress': return <ImageCompressor />;
      default:
        return (
          <div className="flex-1 flex space-x-4 min-h-0">
            {/* Left Side: Raw Input */}
            <div className="flex-1 flex flex-col bg-slate-850 rounded-xl border border-slate-800 shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/50 flex justify-between items-center">
                <span className="font-medium text-slate-300 text-sm flex items-center">
                  <span className="w-2 h-2 rounded-full bg-slate-500 mr-2"></span>
                  Raw Input
                </span>
                <button 
                  onClick={handleClear}
                  className="text-slate-500 hover:text-red-400 p-1 rounded-md hover:bg-slate-700/50 transition-colors"
                  title="Clear Input"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 p-4 bg-transparent outline-none resize-none font-mono text-sm text-slate-300 placeholder-slate-600 focus:ring-inset focus:ring-1 focus:ring-indigo-500/50"
                placeholder={activeTool.platform === 'Web' ? "Paste tool-specific data here..." : `Paste raw ${activeTool.platform} data here...`}
                spellCheck="false"
              />
            </div>

            {/* Middle: Action Button */}
            <div className="flex flex-col justify-center items-center py-8">
              <button
                onClick={handleClean}
                disabled={!input.trim()}
                className="group relative inline-flex items-center justify-center px-6 py-3 font-semibold text-white transition-all duration-200 bg-indigo-600 border border-transparent rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 focus:ring-offset-slate-900 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] disabled:shadow-none"
              >
                <span className="mr-2">Clean Data</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Right Side: Sanitized Output */}
            <div className="flex-1 flex flex-col bg-[#111827] rounded-xl border border-slate-800 shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/50 flex justify-between items-center">
                <span className="font-medium text-slate-300 text-sm flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                  Sanitized Output
                </span>
                <button
                  onClick={handleCopy}
                  disabled={!output}
                  className={`flex items-center px-2 py-1 text-xs font-medium rounded-md transition-colors ${
                    copied 
                      ? 'text-emerald-400 bg-emerald-400/10' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  {copied ? <Check className="w-3.5 h-3.5 mr-1" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="flex-1 relative">
                <textarea
                  value={output}
                  readOnly
                  className="absolute inset-0 w-full h-full p-4 bg-transparent outline-none resize-none font-mono text-sm text-emerald-300"
                  placeholder="Clean data will appear here..."
                  spellCheck="false"
                />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">{activeTool.name}</h2>
          <p className="text-slate-400">{activeTool.description}</p>
        </div>
      </div>

      {renderContent()}
    </div>
  );
}
