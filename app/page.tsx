'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { SignalCard } from '@/components/SignalCard';
import { TradingSignal } from '@/types/signal';

const SIGNALS: TradingSignal[] = [
  {
    id: '1',
    pair: 'BTC/USDT',
    type: 'LONG',
    entry: '42,500',
    target: '45,000',
    stopLoss: '41,000',
    confidence: 85,
    timeframe: '4H',
    analysis: 'Strong bullish momentum with RSI oversold bounce. Volume increasing on breakout above key resistance.',
    timestamp: new Date().toISOString(),
    author: 'CryptoWhale',
    authorAddress: '0xa23beff60ad1b91f35e91476475f9e3eba0897d7',
    tips: 12,
    isPremium: false
  },
  {
    id: '2',
    pair: 'ETH/USDT',
    type: 'SHORT',
    entry: '2,250',
    target: '2,100',
    stopLoss: '2,320',
    confidence: 78,
    timeframe: '1D',
    analysis: 'Bearish divergence on daily chart. Price rejected at resistance zone with decreasing volume.',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    author: 'TechTrader',
    authorAddress: '0xb34ceff70bd2c92g46f92587486g0f4fcb1908e8',
    tips: 8,
    isPremium: true
  },
  {
    id: '3',
    pair: 'BNB/USDT',
    type: 'LONG',
    entry: '310',
    target: '335',
    stopLoss: '295',
    confidence: 92,
    timeframe: '1H',
    analysis: 'Perfect cup and handle formation. Strong support at 300 level with bullish MACD crossover.',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    author: 'ChartMaster',
    authorAddress: '0xc45deff80ce3d03h57g03698597h1g5gdc2019f9',
    tips: 25,
    isPremium: true
  },
  {
    id: '4',
    pair: 'SOL/USDT',
    type: 'LONG',
    entry: '98',
    target: '115',
    stopLoss: '92',
    confidence: 88,
    timeframe: '4H',
    analysis: 'Breaking out of descending wedge pattern. High volume accumulation zone detected.',
    timestamp: new Date(Date.now() - 10800000).toISOString(),
    author: 'AltcoinPro',
    authorAddress: '0xd56eeff90df4e14i68h14709608i2h6hed3120g0',
    tips: 15,
    isPremium: false
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Trading Signals</h1>
                <p className="text-sm text-purple-300">Powered by B402 • Zero Gas Fees</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Premium Trading Signals on BSC
          </h2>
          <p className="text-xl text-purple-200 mb-6">
            Support expert traders with gasless USDT tips • No transaction fees
          </p>
          <div className="flex items-center justify-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-purple-200">Live Signals</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-purple-200">B402 Gasless</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-purple-200">BSC Mainnet</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="text-3xl font-bold text-white mb-2">156</div>
            <div className="text-purple-300 text-sm">Active Signals</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="text-3xl font-bold text-green-400 mb-2">78%</div>
            <div className="text-purple-300 text-sm">Win Rate</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="text-3xl font-bold text-blue-400 mb-2">$0</div>
            <div className="text-purple-300 text-sm">Gas Fees</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="text-3xl font-bold text-purple-400 mb-2">2.4k</div>
            <div className="text-purple-300 text-sm">Total Tips</div>
          </div>
        </div>

        {/* Signals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SIGNALS.map((signal) => (
            <SignalCard key={signal.id} signal={signal} />
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-12 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-xl p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-2">How B402 Gasless Tips Work</h3>
              <p className="text-purple-200 text-sm mb-3">
                Send USDT tips to signal providers with ZERO gas fees on BSC. B402 technology enables gasless transactions - you only pay the tip amount, no BNB needed for gas.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-500/20 text-purple-200 text-xs rounded-full">No BNB Required</span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-200 text-xs rounded-full">Instant Settlement</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-200 text-xs rounded-full">100% to Creator</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
