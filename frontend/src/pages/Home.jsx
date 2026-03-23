import React from 'react';
import { Link } from 'react-router-dom';
import { Percent, Banknote, CalendarDays, ArrowRight, Scale, Sparkles, TrendingUp, Shield } from 'lucide-react';
export default function Home() {
  const modes = [
    {
      title: "Know the Percentage?",
      description: "Calculate interest using standard percentage-based input. E.g., 15% yearly.",
      icon: <Percent className="w-6 h-6 text-primary" />,
      link: "/calculator?mode=percentage",
      color: "from-blue-500/20 to-cyan-500/20",
      iconBg: "bg-blue-100 dark:bg-blue-900/30"
    },
    {
      title: "Know the Amount per Lakh?",
      description: "Enter values like ₹1000, ₹1250, or ₹1500 per lakh.",
      icon: <Banknote className="w-6 h-6 text-emerald-500" />,
      link: "/calculator?mode=per-lakh",
      color: "from-emerald-500/20 to-teal-500/20",
      iconBg: "bg-emerald-100 dark:bg-emerald-900/30"
    },
    {
      title: "Know the Monthly Payment?",
      description: "Find the actual interest rate from your monthly payment.",
      icon: <CalendarDays className="w-6 h-6 text-amber-500" />,
      link: "/calculator?mode=monthly-payment",
      color: "from-amber-500/20 to-orange-500/20",
      iconBg: "bg-amber-100 dark:bg-amber-900/30"
    },
    {
      title: "Compare Two Interest Plans",
      description: "See which option is cheaper over time.",
      icon: <Scale className="w-6 h-6 text-violet-500" />,
      link: "/calculator?mode=compare",
      color: "from-violet-500/20 to-purple-500/20",
      iconBg: "bg-violet-100 dark:bg-violet-900/30"
    }
  ];

  const features = [
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Easy to Use",
      description: "No complex formulas needed"
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Accurate",
      description: "Precise calculations every time"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Private",
      description: "No data stored on servers"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-violet-500/5" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium animate-in fade-in">
              <Sparkles className="w-4 h-4" />
              Simple &amp; Smart Interest Calculator
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white animate-in slide-up">
              Smart{' '}
              <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                Interest
              </span>
              {' '}Calculator
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto animate-in slide-up" style={{ animationDelay: '100ms' }}>
              Calculate interest the easy way — by percentage, monthly payment, or amount per lakh.
              No formulas needed, just enter what you know.
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-6 py-4 animate-in slide-up" style={{ animationDelay: '200ms' }}>
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <span className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300">
                    {feature.icon}
                  </span>
                  {feature.title}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 animate-in slide-up" style={{ animationDelay: '300ms' }}>
              <Link
                to="/calculator"
                className="group inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                Start Calculating
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/calculator?mode=compare"
                className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 px-8 py-4 rounded-xl font-semibold transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:-translate-y-0.5"
              >
                <Scale className="w-5 h-5" />
                Compare Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Modes Grid */}
      <section className="py-16 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
                Choose Your Calculation Method
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
                Select the method that matches the information you have. We'll handle the rest.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {modes.map((mode, idx) => (
                <Link
                  key={idx}
                  to={mode.link}
                  className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/30"
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${mode.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${mode.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                        {mode.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                          {mode.title}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                          {mode.description}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card rounded-2xl p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">5</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Calculation Methods</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">Instant</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Results</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">100%</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Free &amp; Private</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
