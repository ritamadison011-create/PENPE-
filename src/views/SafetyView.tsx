import React from 'react';
import { usePenpe } from '../context/PenpeContext';
import {
  ShieldAlert,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Lock,
  MapPin,
  DollarSign,
  ArrowRight
} from 'lucide-react';

export const SafetyView: React.FC = () => {
  const { navigateTo } = usePenpe();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16 animate-fade-in">
      <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
          <ShieldAlert className="w-4 h-4 text-emerald-600" />
          <span>Community Safety Center</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-slate-900">
          Avoiding Scams & Meeting Safely
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
          The vast majority of PENPE classified transactions are completed hassle-free between local neighbors. Follow these golden rules to protect yourself.
        </p>
      </div>

      {/* The Golden Rule */}
      <div className="bg-amber-500/10 border-2 border-amber-500/40 rounded-3xl p-6 text-slate-900 dark:text-slate-100 space-y-3">
        <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-extrabold text-base">
          <AlertTriangle className="w-5 h-5" />
          <span>The PENPE Golden Rule</span>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed font-semibold">
          Deal locally, face-to-face! You will avoid 99% of scam attempts by following this single rule.
        </p>
      </div>

      {/* Red Flags & Safe Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Do's */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-emerald-600 dark:text-emerald-400 text-base flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <span>Recommended Safe Practices</span>
          </h3>

          <ul className="text-xs space-y-3 text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <span className="font-bold text-emerald-500">•</span>
              <span><strong>Meet in public places:</strong> Bank lobbies, police station designated exchange zones, busy coffee shops.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-emerald-500">•</span>
              <span><strong>Inspect items thoroughly:</strong> Test electronics, laptops, vehicles, and cameras before handing over payment.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-emerald-500">•</span>
              <span><strong>Use secure messaging:</strong> Communicate through the PENPE message portal or direct phone calls.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-emerald-500">•</span>
              <span><strong>Trust your instincts:</strong> If an offer sounds too good to be true, it almost certainly is.</span>
            </li>
          </ul>
        </div>

        {/* Donts / Red Flags */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-rose-600 dark:text-rose-400 text-base flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <XCircle className="w-5 h-5 text-rose-500" />
            <span>Scam Warning Signs</span>
          </h3>

          <ul className="text-xs space-y-3 text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <span className="font-bold text-rose-500">•</span>
              <span><strong>No wire transfers:</strong> Never send money via Western Union, MoneyGram, or cryptocurrency.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-rose-500">•</span>
              <span><strong>No gift card payments:</strong> Anyone asking for Apple or Amazon gift card codes is a scammer.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-rose-500">•</span>
              <span><strong>Cashier checks / Overpayments:</strong> Never accept checks for more than the asking price.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-rose-500">•</span>
              <span><strong>Sight-unseen apartment rentals:</strong> Do not pay security deposits without a physical walk-through.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center pt-4">
        <button
          onClick={() => navigateTo('browse')}
          className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-full text-xs shadow-lg inline-flex items-center gap-2"
        >
          <span>Return to Classifieds Search</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
