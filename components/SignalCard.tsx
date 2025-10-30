'use client';

import { useState } from 'react';
import { TradingSignal } from '@/types/signal';
import { TipModal } from './TipModal';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, ClockIcon, FireIcon, LockClosedIcon } from '@heroicons/react/24/solid';

interface SignalCardProps {
  signal: TradingSignal;
}

export function SignalCard({ signal }: SignalCardProps) {
  const [showTipModal, setShowTipModal] = useState(false);
  const [showFullAnalysis, setShowFullAnalysis] = useState(false);

  const isLong = signal.type === 'LONG';
  const timeAgo = getTimeAgo(signal.timestamp);

  return (
    <>
      <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-500/40 transition-all">
        {/* Header */}
        <div className="p-6 border-b border-purple-500/10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                isLong ? 'bg-green-500/20' : 'bg-red-500/20'
              }`}>
                {isLong ? (
                  <ArrowTrendingUpIcon className="w-6 h-6 text-green-400" />
                ) : (
                  <ArrowTrendingDownIcon className="w-6 h-6 text-red-400" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{signal.pair}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                    isLong ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {signal.type}
                  </span>
                  <span className="px-2 py-0.5 text-xs bg-purple-500/20 text-purple-300 rounded">
                    {signal.timeframe}
                  </span>
                </div>
              </div>
            </div>
            {signal.isPremium && (
              <div className="flex items-center space-x-1 px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded">
                <FireIcon className="w-3 h-3" />
                <span>Premium</span>
              </div>
            )}
          </div>

          {/* Confidence */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-purple-300">Confidence</span>
              <span className="text-white font-semibold">{signal.confidence}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  signal.confidence >= 80 ? 'bg-green-500' : 
                  signal.confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${signal.confidence}%` }}
              />
            </div>
          </div>

          {/* Price Levels */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="text-xs text-purple-300 mb-1">Entry</div>
              <div className="text-sm font-semibold text-white">${signal.entry}</div>
            </div>
            <div>
              <div className="text-xs text-purple-300 mb-1">Target</div>
              <div className="text-sm font-semibold text-green-400">${signal.target}</div>
            </div>
            <div>
              <div className="text-xs text-purple-300 mb-1">Stop Loss</div>
              <div className="text-sm font-semibold text-red-400">${signal.stopLoss}</div>
            </div>
          </div>
        </div>

        {/* Analysis */}
        <div className="p-6 border-b border-purple-500/10">
          <h4 className="text-sm font-semibold text-white mb-2">Analysis</h4>
          {signal.isPremium && !showFullAnalysis ? (
            <div className="relative">
              <p className="text-sm text-purple-200 blur-sm select-none">
                {signal.analysis}
              </p>
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setShowFullAnalysis(true)}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all flex items-center space-x-2"
                >
                  <LockClosedIcon className="w-4 h-4" />
                  <span>Unlock with Tip</span>
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-purple-200">{signal.analysis}</p>
          )}
        </div>

        {/* Footer */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {signal.author[0]}
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{signal.author}</div>
                <div className="flex items-center space-x-1 text-xs text-purple-300">
                  <ClockIcon className="w-3 h-3" />
                  <span>{timeAgo}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-purple-300">{signal.tips} tips</div>
            </div>
          </div>

          <button
            onClick={() => setShowTipModal(true)}
            className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
          >
            Send Gasless Tip (USDT)
          </button>
        </div>
      </div>

      {showTipModal && (
        <TipModal
          signal={signal}
          onClose={() => setShowTipModal(false)}
          onSuccess={() => {
            setShowFullAnalysis(true);
            setShowTipModal(false);
          }}
        />
      )}
    </>
  );
}

function getTimeAgo(timestamp: string): string {
  const now = new Date();
  const then = new Date(timestamp);
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
