import React, { useState } from 'react';
import { Key, X, Check, ExternalLink, ShieldCheck, Sparkles, AlertCircle } from './Icons.jsx';
import { AVAILABLE_MODELS, getStoredModel, setStoredModel } from '../services/geminiService';

export default function ApiKeyModal({ isOpen, onClose, currentApiKey, onSaveApiKey, showToast }) {
  const [keyInput, setKeyInput] = useState(currentApiKey || '');
  const [selectedModel, setSelectedModel] = useState(getStoredModel());
  const [testing, setTesting] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveApiKey(keyInput.trim());
    setStoredModel(selectedModel);
    showToast(keyInput.trim() ? 'Gemini API Key saved successfully!' : 'Switched to Demo / Fallback mode.', 'success');
    onClose();
  };

  const handleClear = () => {
    setKeyInput('');
    onSaveApiKey('');
    showToast('API Key cleared. Running in Demo mode.', 'info');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Gemini API Settings</h3>
            <p className="text-xs text-slate-400">Configure your Google Gemini API Key</p>
          </div>
        </div>

        {/* Info Banner */}
        <div className="p-3.5 rounded-xl bg-indigo-950/50 border border-indigo-500/30 text-xs text-indigo-200 space-y-1">
          <div className="flex items-center space-x-1.5 font-bold text-indigo-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Secure & Private Local Storage</span>
          </div>
          <p>
            Your API key is stored locally in your browser’s <code className="bg-slate-950 px-1 py-0.5 rounded text-indigo-300">localStorage</code> and is sent directly to Google Gemini endpoints.
          </p>
        </div>

        {/* API Key Input */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Gemini API Key
          </label>
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="AIzaSy..."
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white placeholder-slate-500 text-sm font-mono"
          />
          <div className="flex justify-between items-center text-xs pt-1">
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-400 hover:text-indigo-300 underline flex items-center space-x-1"
            >
              <span>Get Free Key at Google AI Studio</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            {keyInput && (
              <button
                onClick={handleClear}
                className="text-slate-400 hover:text-rose-400"
              >
                Clear Key
              </button>
            )}
          </div>
        </div>

        {/* Model Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Preferred Gemini Model
          </label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          >
            {AVAILABLE_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        {/* Demo Mode Disclaimer */}
        {!keyInput && (
          <div className="flex items-start space-x-2 text-xs text-amber-300/90 bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <span>
              Without an API key, MS Study Assistant will use built-in offline smart responses so you can try all features immediately!
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center space-x-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>

      </div>
    </div>
  );
}
