import React, { useState } from 'react';
import InputField from '../components/InputField';
import ResultCard from '../components/ResultCard';
import { api } from '../services/api';

export default function ReverseRateMode() {
  const [formData, setFormData] = useState({
    loan_amount: '',
    monthly_interest: '',
    total_interest: '',
    months: '',
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        loan_amount: Number(formData.loan_amount),
      };
      
      if (formData.monthly_interest) {
        payload.monthly_interest = Number(formData.monthly_interest);
      } else if (formData.total_interest && formData.months) {
        payload.total_interest = Number(formData.total_interest);
        payload.months = Number(formData.months);
      } else {
        throw new Error("Provide either Monthly Interest OR (Total Interest and Months)");
      }

      const data = await api.calculateReverseRate(payload);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Calculation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <form onSubmit={handleSubmit} className="mb-6 space-y-4">
        <p className="text-sm text-slate-500 mb-4">Find the actual monthly and yearly rate based on your payment details.</p>
        <InputField 
          label="Loan Amount" name="loan_amount" value={formData.loan_amount} onChange={handleChange} placeholder="e.g. 100000" 
        />
        
        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white dark:bg-slate-900 px-2 text-xs text-slate-500 uppercase tracking-wider">Option 1: By Monthly Amount</span>
          </div>
        </div>

        <InputField 
          label="Monthly Interest Amount" name="monthly_interest" value={formData.monthly_interest} onChange={handleChange} placeholder="e.g. 1250" required={false}
        />

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white dark:bg-slate-900 px-2 text-xs text-slate-500 uppercase tracking-wider">Option 2: By Total Interest</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputField 
            label="Total Interest Paid" name="total_interest" value={formData.total_interest} onChange={handleChange} placeholder="e.g. 15000" required={false}
          />
          <InputField 
            label="For Number of Months" name="months" value={formData.months} onChange={handleChange} placeholder="e.g. 12" required={false}
          />
        </div>
        
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-md px-4 py-2 font-medium transition-colors disabled:opacity-50">
          {loading ? 'Finding Rate...' : 'Find Rate'}
        </button>
      </form>
      {result && <ResultCard result={result} title="Reverse Rate Result" />}
    </div>
  );
}
