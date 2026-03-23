import React, { useState } from 'react';
import InputField from '../components/InputField';
import { api } from '../services/api';

export default function ComparePlansMode() {
  const [formData, setFormData] = useState({
    loan_amount: '',
    months: '',
    plan_a_type: 'per_lakh',
    plan_a_value: '',
    plan_b_type: 'per_lakh',
    plan_b_value: '',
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
      const data = await api.comparePlans({
        loan_amount: Number(formData.loan_amount),
        months: Number(formData.months),
        plan_a: { type: formData.plan_a_type, value: Number(formData.plan_a_value) },
        plan_b: { type: formData.plan_b_type, value: Number(formData.plan_b_value) }
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Comparison failed');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <form onSubmit={handleSubmit} className="mb-8 space-y-6">
        <p className="text-sm text-slate-500 mb-4">Compare two different interest plans side-by-side to see which is cheaper.</p>
        
        <div className="grid grid-cols-2 gap-4">
          <InputField label="Loan Amount" name="loan_amount" value={formData.loan_amount} onChange={handleChange} placeholder="e.g. 340000" />
          <InputField label="Duration (Months)" name="months" value={formData.months} onChange={handleChange} placeholder="e.g. 12" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg space-y-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Plan A</h3>
            <select name="plan_a_type" value={formData.plan_a_type} onChange={handleChange} className="w-full h-10 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2 text-sm">
              <option value="per_lakh">By Per Lakh (Monthly)</option>
              <option value="percentage">By Percentage (Yearly %)</option>
            </select>
            <InputField 
              label={formData.plan_a_type === 'per_lakh' ? "Interest per Lakh" : "Yearly Rate %"} 
              name="plan_a_value" value={formData.plan_a_value} onChange={handleChange} placeholder="e.g. 1250 or 15" 
            />
          </div>

          <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg space-y-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Plan B</h3>
            <select name="plan_b_type" value={formData.plan_b_type} onChange={handleChange} className="w-full h-10 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2 text-sm">
              <option value="per_lakh">By Per Lakh (Monthly)</option>
              <option value="percentage">By Percentage (Yearly %)</option>
            </select>
            <InputField 
              label={formData.plan_b_type === 'per_lakh' ? "Interest per Lakh" : "Yearly Rate %"} 
              name="plan_b_value" value={formData.plan_b_value} onChange={handleChange} placeholder="e.g. 1500 or 18" 
            />
          </div>
        </div>
        
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-md px-4 py-2 font-medium transition-colors">
          {loading ? 'Comparing...' : 'Compare Plans'}
        </button>
      </form>

      {result && (
        <div className="space-y-6 animate-in zoom-in-95 duration-300">
          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl border-2 ${result.better_plan === 'Plan A' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-800'}`}>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold">Plan A</h4>
                {result.better_plan === 'Plan A' && <span className="text-[10px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full uppercase font-bold">Better</span>}
              </div>
              <p className="text-sm text-slate-500 mb-1">Monthly Interest: <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(result.plan_a.monthly_interest)}</span></p>
              <p className="text-sm text-slate-500">Total Interest: <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(result.plan_a.total_interest)}</span></p>
            </div>

            <div className={`p-4 rounded-xl border-2 ${result.better_plan === 'Plan B' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-800'}`}>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold">Plan B</h4>
                {result.better_plan === 'Plan B' && <span className="text-[10px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full uppercase font-bold">Better</span>}
              </div>
              <p className="text-sm text-slate-500 mb-1">Monthly Interest: <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(result.plan_b.monthly_interest)}</span></p>
              <p className="text-sm text-slate-500">Total Interest: <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(result.plan_b.total_interest)}</span></p>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl flex flex-col items-center text-center space-y-2">
            <p className="text-primary font-bold text-sm tracking-widest uppercase">Result</p>
            <h3 className="text-2xl font-extrabold">
              {result.better_plan === 'Both plans are equal' ? 'Both Plans are Equal!' : `${result.better_plan} is cheaper!`}
            </h3>
            {result.better_plan !== 'Both plans are equal' && (
              <>
                <p className="text-slate-400">You save <span className="text-white font-bold">{formatCurrency(result.difference_total)}</span> in total interest.</p>
                <p className="text-slate-400 text-sm">Monthly saving: {formatCurrency(result.difference_monthly)}</p>
              </>
            )}
            {result.better_plan === 'Both plans are equal' && (
              <p className="text-slate-400">Both plans cost exactly the same amount in interest.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
