import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4 justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <Calculator className="h-6 w-6" />
          <span>Smart Interest</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="transition-colors hover:text-primary text-foreground/80">Home</Link>
          <Link to="/calculator" className="transition-colors hover:text-primary text-foreground/80">Calculator</Link>
          <Link to="/history" className="transition-colors hover:text-primary text-foreground/80">History</Link>
          <Link to="/about" className="transition-colors hover:text-primary text-foreground/80">About</Link>
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
