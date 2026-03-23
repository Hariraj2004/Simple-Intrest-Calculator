import React from 'react';
import { TrendingUp, Percent, IndianRupee, Clock, Calculator, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const iconMap = {
  monthly_interest: TrendingUp,
  total_interest: Calculator,
  total_amount: IndianRupee,
  monthly_rate: Percent,
  yearly_rate: Percent,
  monthly_payment: IndianRupee,
  per_lakh_value: IndianRupee,
  plan_a: Calculator,
  plan_b: Calculator,
  difference_monthly: ArrowDownRight,
  difference_total: ArrowDownRight,
  better_plan: ArrowUpRight,
};

const formatValue = (key, value) => {
  if (key === 'better_plan') {
    return value;
  }
  if (typeof value !== 'number') {
    return value;
  }
  if (key.toLowerCase().includes('rate')) {
    return `${value}%`;
  }
  if (key.toLowerCase().includes('interest') || key.toLowerCase().includes('amount') || key.toLowerCase().includes('payment') || key.toLowerCase().includes('value') || key.toLowerCase().includes('difference')) {
    return `₹${value.toLocaleString('en-IN')}`;
  }
  return value;
};

const formatLabel = (key) => {
  return key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase())
    .replace(/Per Lakh/g, 'Per Lakh')
    .replace(/Per Lakh Value/g, 'Interest Per Lakh');
};

export default function ResultCard({ result, title = "Calculation Result" }) {
  if (!result) return null;

  const entries = Object.entries(result).filter(([key]) => key !== 'error');
  const hasComparison = result.plan_a && result.plan_b;

  if (hasComparison) {
    return <ComparisonResult result={result} />;
  }

  const primaryValue = entries.find(([key]) => key === 'total_amount')?.[1] ||
                      entries.find(([key]) => key === 'total_interest')?.[1] ||
                      entries[0]?.[1];
  const primaryKey = entries.find(([key]) => key === 'total_amount')?.[0] ||
                     entries.find(([key]) => key === 'total_interest')?.[0] ||
                     entries[0]?.[0];

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl animate-in scale-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent dark:from-primary/20 dark:via-primary/10 dark:to-transparent px-6 py-5 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-xl">
            <Calculator className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-bold text-xl text-slate-900 dark:text-white">{title}</h3>
        </div>
      </div>

      {/* Primary Value Display */}
      <div className="px-6 py-8 bg-gradient-to-b from-slate-50/50 to-transparent dark:from-slate-800/30 dark:to-transparent">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {formatLabel(primaryKey)}
        </span>
        <div className="mt-2 text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
          {formatValue(primaryKey, primaryValue)}
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {entries.filter(([key]) => key !== primaryKey).map(([key, value], index) => {
            const Icon = iconMap[key] || TrendingUp;
            return (
              <div
                key={key}
                className="group flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-primary/30 dark:hover:border-primary/30 transition-all duration-300 hover:shadow-md"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-2.5 bg-white dark:bg-slate-700 rounded-lg shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    {formatLabel(key)}
                  </p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white truncate">
                    {formatValue(key, value)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Summary Bar */}
      <div className="px-6 pb-6">
        <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50/50 to-blue-50/50 dark:from-emerald-900/20 dark:to-blue-900/20 border border-emerald-100/50 dark:border-emerald-800/30">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Interest Breakdown</span>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded-full">
              Simple Interest
            </span>
          </div>
          <VisualBars result={result} />
        </div>
      </div>
    </div>
  );
}

function VisualBars({ result }) {
  const totalInterest = result.total_interest || 0;
  const totalAmount = result.total_amount || 0;
  const loanAmount = totalAmount > 0 ? totalAmount - totalInterest : 0;

  const principalPercent = totalAmount > 0 ? (loanAmount / totalAmount) * 100 : 50;
  const interestPercent = totalAmount > 0 ? (totalInterest / totalAmount) * 100 : 50;

  return (
    <div className="space-y-3">
      {/* Principal Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-slate-600 dark:text-slate-400">Principal</span>
          <span className="font-medium text-slate-900 dark:text-white">
            {loanAmount > 0 ? `₹${loanAmount.toLocaleString('en-IN')}` : '—'}
          </span>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full progress-bar-fill"
            style={{ width: `${principalPercent}%` }}
          />
        </div>
      </div>

      {/* Interest Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-slate-600 dark:text-slate-400">Interest</span>
          <span className="font-medium text-slate-900 dark:text-white">
            {totalInterest > 0 ? `₹${totalInterest.toLocaleString('en-IN')}` : '—'}
          </span>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full progress-bar-fill"
            style={{ width: `${interestPercent}%` }}
          />
        </div>
      </div>

      {/* Total Indicator */}
      <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-700">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Total</span>
        <span className="text-lg font-bold text-slate-900 dark:text-white">
          {totalAmount > 0 ? `₹${totalAmount.toLocaleString('en-IN')}` : '—'}
        </span>
      </div>
    </div>
  );
}

function ComparisonResult({ result }) {
  const { plan_a, plan_b, difference_monthly, difference_total, better_plan } = result;

  const planAColor = better_plan === 'Plan A' ? 'emerald' : 'slate';
  const planBColor = better_plan === 'Plan B' ? 'emerald' : 'slate';

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl animate-in scale-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent dark:from-primary/20 dark:via-primary/10 dark:to-transparent px-6 py-5 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-xl">
            <ArrowUpRight className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-bold text-xl text-slate-900 dark:text-white">Plan Comparison</h3>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Plan A */}
          <div className={`relative overflow-hidden rounded-xl border-2 ${better_plan === 'Plan A' ? 'border-emerald-500 shadow-lg shadow-emerald-100 dark:shadow-emerald-900/20' : 'border-slate-200 dark:border-slate-700'} bg-slate-50 dark:bg-slate-800/50 p-5`}>
            {better_plan === 'Plan A' && (
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                RECOMMENDED
              </div>
            )}
            <div className="flex items-center gap-2 mb-4">
              <div className={`p-2 rounded-lg ${better_plan === 'Plan A' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'}`}>
                <span className="font-bold">A</span>
              </div>
              <h4 className="font-semibold text-slate-900 dark:text-white">Plan A</h4>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Monthly Interest</span>
                <span className="font-medium text-slate-900 dark:text-white">₹{plan_a.monthly_interest?.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Total Interest</span>
                <span className="font-medium text-slate-900 dark:text-white">₹{plan_a.total_interest?.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Yearly Rate</span>
                <span className="font-medium text-slate-900 dark:text-white">{plan_a.yearly_rate}%</span>
              </div>
            </div>
          </div>

          {/* Plan B */}
          <div className={`relative overflow-hidden rounded-xl border-2 ${better_plan === 'Plan B' ? 'border-emerald-500 shadow-lg shadow-emerald-100 dark:shadow-emerald-900/20' : 'border-slate-200 dark:border-slate-700'} bg-slate-50 dark:bg-slate-800/50 p-5`}>
            {better_plan === 'Plan B' && (
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                RECOMMENDED
              </div>
            )}
            <div className="flex items-center gap-2 mb-4">
              <div className={`p-2 rounded-lg ${better_plan === 'Plan B' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'}`}>
                <span className="font-bold">B</span>
              </div>
              <h4 className="font-semibold text-slate-900 dark:text-white">Plan B</h4>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Monthly Interest</span>
                <span className="font-medium text-slate-900 dark:text-white">₹{plan_b.monthly_interest?.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Total Interest</span>
                <span className="font-medium text-slate-900 dark:text-white">₹{plan_b.total_interest?.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Yearly Rate</span>
                <span className="font-medium text-slate-900 dark:text-white">{plan_b.yearly_rate}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Savings Summary */}
        {better_plan !== 'Both plans are equal' && (
          <div className="mt-6 p-5 rounded-xl bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/30 dark:to-green-900/20 border border-emerald-200 dark:border-emerald-800">
            <div className="flex items-center gap-2 mb-3">
              <ArrowDownRight className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h4 className="font-semibold text-emerald-800 dark:text-emerald-300">Your Savings</h4>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-emerald-600 dark:text-emerald-400">Monthly Savings</p>
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                  ₹{difference_monthly?.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-sm text-emerald-600 dark:text-emerald-400">Total Savings</p>
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                  ₹{difference_total?.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
