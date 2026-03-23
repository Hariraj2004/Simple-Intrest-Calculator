import React from 'react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">About Smart Interest Calculator</h1>
      <div className="prose dark:prose-invert">
        <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
          This application helps users calculate interest in a practical and user-friendly way. 
          Many people do not know finance formulas, but they may know the monthly amount, interest percentage, or amount charged per lakh. 
          This app makes those calculations simple and understandable.
        </p>
      </div>
    </div>
  );
}
