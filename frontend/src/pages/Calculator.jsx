import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PercentageMode from '../sections/PercentageMode';
import PerLakhMode from '../sections/PerLakhMode';
import MonthlyPaymentMode from '../sections/MonthlyPaymentMode';
import ReverseRateMode from '../sections/ReverseRateMode';
import ComparePlansMode from '../sections/ComparePlansMode';

export default function Calculator() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') || 'percentage';
  const [activeTab, setActiveTab] = useState(initialMode);

  useEffect(() => {
    setActiveTab(initialMode);
  }, [initialMode]);

  const handleTabChange = (mode) => {
    setSearchParams({ mode });
    setActiveTab(mode);
  };

  const tabs = [
    { id: 'percentage', label: 'By Percentage' },
    { id: 'per-lakh', label: 'By Per Lakh' },
    { id: 'monthly-payment', label: 'By Monthly Payment' },
    { id: 'reverse-rate', label: 'Find Actual Rate' },
    { id: 'compare', label: 'Compare Plans' },
  ];

  const renderActiveMode = () => {
    switch (activeTab) {
      case 'percentage':
        return <PercentageMode />;
      case 'per-lakh':
        return <PerLakhMode />;
      case 'monthly-payment':
        return <MonthlyPaymentMode />;
      case 'reverse-rate':
        return <ReverseRateMode />;
      case 'compare':
        return <ComparePlansMode />;
      default:
        return <PercentageMode />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Calculator</h1>
        <p className="text-slate-500 dark:text-slate-400">
          Choose how you want to calculate. You only need to enter the details you already know.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mb-6">
        <div className="flex overflow-x-auto border-b border-slate-200 dark:border-slate-800 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex-1 min-w-[max-content] px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap
                ${activeTab === tab.id 
                  ? 'border-b-2 border-primary text-primary bg-primary/5 dark:bg-primary/10' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 dark:hover:text-slate-300'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="p-6">
          {renderActiveMode()}
        </div>
      </div>
    </div>
  );
}
