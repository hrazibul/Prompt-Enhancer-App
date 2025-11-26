import React from 'react';
import { UserIcon, SparklesIcon } from './icons';

interface HeaderProps {
  onSignOut: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSignOut }) => {
  return (
    <header className="relative pb-12 md:pb-20">
      <div className="py-4 container mx-auto px-4 flex justify-between items-center mb-12 md:mb-16">
        <div className="flex items-center gap-2">
          <SparklesIcon className="w-6 h-6 text-emerald-400" />
           <span className="text-lg sm:text-xl font-bold text-white whitespace-nowrap">
             Enhanced Prompt
           </span>
        </div>
        <button 
          onClick={onSignOut}
          className="flex items-center gap-2 text-sm font-medium border border-gray-700 hover:border-red-500/50 bg-gray-800/50 hover:bg-red-900/20 text-gray-300 hover:text-red-400 px-3 sm:px-4 py-2 rounded-lg transition-all">
          <UserIcon className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-tight mb-4 pb-2">
          Enhance Your AI Prompts
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400">
          Transform your prompts into powerful, detailed instructions that get better results from AI models. Choose your enhancement mode and see the difference.
        </p>
        <a
          href="#enhancer"
          className="mt-8 inline-block bg-emerald-500 text-white font-semibold py-3 px-6 md:px-8 rounded-lg shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105 text-base md:text-lg"
        >
          Try The Enhancer
        </a>
      </div>
    </header>
  );
};