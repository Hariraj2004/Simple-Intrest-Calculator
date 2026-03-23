import React, { useState } from 'react';
import InputField from '../components/InputField';
import ResultCard from '../components/ResultCard';
import { api } from '../services/api';

export default function PerLakhMode() {
  const [formData, setFormData] = useState({
    loan_amount: '',
    interest_per_lakh: '',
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
      const data = await api.calculatePerLakh({
        loan_amount: Number(formData.loan_amount),
        interest_per_lakh: Number(formData.interest_per_lakh),
        months: Number(formData.months),
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Calculation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <form onSubmit={handleSubmit} className="mb-6 space-y-4">
        <p className="text-sm text-slate-500 mb-4">Useful when interest is told like ₹1000 per lakh, ₹1250 per lakh, or ₹1500 per lakh.</p>
        <InputField 
          label="Loan Amount" name="loan_amount" value={formData.loan_amount} onChange={handleChange} placeholder="e.g. 340000" 
        />
        <InputField 
          label="Interest per Lakh (per month)" name="interest_per_lakh" value={formData.interest_per_lakh} onChange={handleChange} placeholder="e.g. 1500" helperText="Amount charged per ₹1,00,000 every month"
        />
        <InputField 
          label="Number of Months" name="months" value={formData.months} onChange={handleChange} placeholder="e.g. 23" 
        />
        
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-md px-4 py-2 font-medium transition-colors disabled:opacity-50">
          {loading ? 'Calculating...' : 'Calculate Interest'}
        </button>
      </form>
      {result && <ResultCard result={result} title="Per Lakh Result" />}
    </div>
  );
}
