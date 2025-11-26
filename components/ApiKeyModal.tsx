import React, { useState } from 'react';
import { SparklesIcon, LockIcon } from './icons';

interface ApiKeyModalProps {
  isOpen: boolean;
  onSave: (key: string) => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onSave }) => {
  const [key, setKey] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[60] p-4">
      <div className="bg-[#181818] border border-gray-700 rounded-2xl p-8 max-w-md w-full shadow-2xl text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-900/50 mb-6">
            <LockIcon className="w-6 h-6 text-emerald-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Enter Gemini API Key</h2>
        <p className="text-gray-400 mb-6">
          To use this application, please provide your Google Gemini API key.
        </p>
        
        <form onSubmit={(e) => { e.preventDefault(); if(key.trim()) onSave(key); }}>
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Enter API Key (AIza...)"
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 mb-4"
            autoFocus
          />
          <button
            type="submit"
            disabled={!key.trim()}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Start Enhancing <SparklesIcon className="w-4 h-4" />
          </button>
        </form>
        <p className="mt-4 text-xs text-gray-500">
            Don't have a key? <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">Get one here</a>.
        </p>
      </div>
    </div>
  );
};