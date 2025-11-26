import React, { useState, useEffect } from 'react';
import { HistoryItem } from '../types';
import { subscribeToHistory } from '../services/historyService';
import { ClockIcon, SparklesIcon, ArrowRightIcon } from './icons';

interface HistorySectionProps {
    userId: string;
    onSelectPrompt: (prompt: string) => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({ userId, onSelectPrompt }) => {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        const unsubscribe = subscribeToHistory(userId, (items) => {
            setHistory(items);
            setIsLoading(false);
        });
        return () => unsubscribe();
    }, [userId]);

    const displayItems = isExpanded ? history : history.slice(0, 3);

    return (
        <section className="mt-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6 px-2">
                <ClockIcon className="w-6 h-6 text-emerald-400" />
                <h2 className="text-2xl font-bold text-white">Recent Enhancements</h2>
            </div>
            
            {history.length === 0 ? (
                <div className="bg-gray-900/30 border border-gray-800 border-dashed rounded-xl p-8 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-800 mb-4">
                        <ClockIcon className="w-6 h-6 text-gray-600" />
                    </div>
                    <p className="text-gray-400 font-medium">No history yet</p>
                    <p className="text-sm text-gray-600 mt-1">Your enhanced prompts will appear here automatically.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {displayItems.map((item) => (
                        <div 
                            key={item.id}
                            onClick={() => onSelectPrompt(item.originalPrompt)}
                            className="bg-gray-900/50 border border-gray-700/50 rounded-xl p-4 hover:bg-gray-800/60 cursor-pointer transition-all group"
                        >
                            <div className="flex justify-between items-start gap-4">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-emerald-900/30 text-emerald-400 border border-emerald-900/50 capitalize">
                                            {item.mode}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : 'Just now'}
                                        </span>
                                    </div>
                                    <p className="text-gray-300 text-sm line-clamp-2 font-medium mb-1">
                                        {item.originalPrompt}
                                    </p>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <SparklesIcon className="w-3 h-3" />
                                        <span className="truncate max-w-md">{item.enhancedPrompt.substring(0, 60)}...</span>
                                    </div>
                                </div>
                                <ArrowRightIcon className="w-5 h-5 text-gray-600 group-hover:text-emerald-400 transition-colors mt-2" />
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
            {history.length > 3 && (
                <div className="mt-4 text-center">
                    <button 
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                        {isExpanded ? 'Show Less' : `Show All (${history.length})`}
                    </button>
                </div>
            )}
        </section>
    );
};