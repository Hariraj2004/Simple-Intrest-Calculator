import React, { useState } from 'react';
import InputField from '../components/InputField';
import ResultCard from '../components/ResultCard';
import { api } from '../services/api';

export default function PercentageMode() {
  const [formData, setFormData] = useState({
    loan_amount: '',
    interest_rate: '',
    time_value: '',
    time_unit: 'months'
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
      const data = await api.calculatePercentage({
        loan_amount: Number(formData.loan_amount),
        interest_rate: Number(formData.interest_rate),
        time_value: Number(formData.time_value),
        time_unit: formData.time_unit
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
        <p className="text-sm text-slate-500 mb-4">Enter the amount, annual interest rate, and time period to calculate simple interest.</p>
        <InputField 
          label="Loan Amount" name="loan_amount" value={formData.loan_amount} onChange={handleChange} placeholder="e.g. 340000" 
        />
        <InputField 
          label="Interest Rate (%)" name="interest_rate" value={formData.interest_rate} onChange={handleChange} placeholder="e.g. 15" helperText="Yearly percentage rate"
        />
        <div className="grid grid-cols-2 gap-4">
          <InputField 
            label="Time Period" name="time_value" value={formData.time_value} onChange={handleChange} placeholder="e.g. 12" 
          />
          <div className="space-y-2 mb-4">
            <label className="text-sm font-medium leading-none text-slate-900 dark:text-slate-200">Time Unit</label>
            <select name="time_unit" value={formData.time_unit} onChange={handleChange} className="flex h-10 w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>
          </div>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-md px-4 py-2 font-medium transition-colors disabled:opacity-50">
          {loading ? 'Calculating...' : 'Calculate Interest'}
        </button>
      </form>
      {result && <ResultCard result={result} title="Percentage Result" />}
    </div>
  );
}
