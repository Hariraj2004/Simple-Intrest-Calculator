import React, { useState } from 'react';
import InputField from '../components/InputField';
import ResultCard from '../components/ResultCard';
import { api } from '../services/api';

export default function MonthlyPaymentMode() {
  const [formData, setFormData] = useState({
    loan_amount: '',
    monthly_payment: '',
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
      const data = await api.calculateMonthlyPayment({
        loan_amount: Number(formData.loan_amount),
        monthly_payment: Number(formData.monthly_payment),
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
        <p className="text-sm text-slate-500 mb-4">Use this if you know how much you pay every month but do not know the real percentage.</p>
        <InputField 
          label="Loan Amount" name="loan_amount" value={formData.loan_amount} onChange={handleChange} placeholder="e.g. 340000" 
        />
        <InputField 
          label="Total Monthly Payment (EMI)" name="monthly_payment" value={formData.monthly_payment} onChange={handleChange} placeholder="e.g. 15000"
        />
        
        <InputField 
          label="Number of Months" name="months" value={formData.months} onChange={handleChange} placeholder="e.g. 23" 
        />
        
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-md px-4 py-2 font-medium transition-colors disabled:opacity-50">
          {loading ? 'Finding...' : 'Find Actual Rate'}
        </button>
      </form>
      {result && <ResultCard result={result} title="Monthly Rate Result" />}
    </div>
  );
}
