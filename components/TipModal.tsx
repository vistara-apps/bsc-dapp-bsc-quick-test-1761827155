'use client';

import { useState } from 'react';
import { TradingSignal } from '@/types/signal';
import { useB402Payment } from '@/hooks/useB402Payment';
import { useAccount } from 'wagmi';
import { XMarkIcon, CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/solid';

interface TipModalProps {
  signal: TradingSignal;
  onClose: () => void;
  onSuccess: () => void;
}

const TIP_AMOUNTS = ['0.5', '1', '2', '5', '10'];

export function TipModal({ signal, onClose, onSuccess }: TipModalProps) {
  const [selectedAmount, setSelectedAmount] = useState('1');
  const [customAmount, setCustomAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');

  const { pay } = useB402Payment();
  const { isConnected } = useAccount();

  const handleTip = async () => {
    if (!isConnected) {
      setError('Please connect your wallet first');
      return;
    }

    const amount = customAmount || selectedAmount;
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const result = await pay({
        amount,
        recipientAddress: signal.authorAddress,
      });

      setTxHash(result.txHash);
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
      setIsProcessing(false);
    }
  };

  if (txHash) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-slate-800 border border-purple-500/20 rounded-2xl max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircleIcon className="w-10 h-10 text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Tip Sent!</h3>
          <p className="text-purple-200 mb-6">
            Your gasless tip has been successfully sent to {signal.author}
          </p>
          <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
            <div className="text-xs text-purple-300 mb-1">Transaction Hash</div>
            <div className="text-sm text-white font-mono break-all">{txHash}</div>
          </div>
          <a
            href={`https://bscscan.com/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 text-sm underline"
          >
            View on BscScan
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 border border-purple-500/20 rounded-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-purple-500/10">
          <h3 className="text-xl font-bold text-white">Send Gasless Tip</h3>
          <button
            onClick={onClose}
            className="text-purple-300 hover:text-white transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Signal Info */}
          <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {signal.author[0]}
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{signal.author}</div>
                <div className="text-xs text-purple-300">{signal.pair} Signal</div>
              </div>
            </div>
            <div className="text-xs text-purple-300">
              Recipient: <span className="text-purple-200 font-mono">{signal.authorAddress.slice(0, 6)}...{signal.authorAddress.slice(-4)}</span>
            </div>
          </div>

          {/* Amount Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-white mb-3">Select Amount (USDT)</label>
            <div className="grid grid-cols-5 gap-2 mb-4">
              {TIP_AMOUNTS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount('');
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    selectedAmount === amount && !customAmount
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-700 text-purple-300 hover:bg-slate-600'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                type="number"
                step="0.1"
                min="0"
                placeholder="Custom amount"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount('');
                }}
                className="w-full px-4 py-3 bg-slate-900/50 border border-purple-500/20 rounded-lg text-white placeholder-purple-400 focus:outline-none focus:border-purple-500/40"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 text-sm">
                USDT
              </div>
            </div>
          </div>

          {/* Info Banner */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-sm text-blue-200">
                  <strong>Zero Gas Fees!</strong> B402 enables gasless USDT transfers on BSC. You only pay the tip amount - no BNB needed.
                </div>
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <ExclamationCircleIcon className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-red-200">{error}</div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1 px-4 py-3 bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={handleTip}
              disabled={isProcessing || !isConnected}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : 'Send Tip'}
            </button>
          </div>

          {!isConnected && (
            <p className="text-center text-sm text-purple-300 mt-4">
              Please connect your wallet to send tips
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
