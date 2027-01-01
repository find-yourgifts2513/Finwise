import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  PieChart,
  Bot,
  BookOpen,
  Calculator,
  Target,
  Activity,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Mail,
} from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import HeroIllustration from '../components/landing/HeroIllustration';

const FEATURES = [
  {
    icon: PieChart,
    title: '50/30/20 Smart Budget Planner',
    desc: 'Automatically split income into Needs, Wants, and Savings with customizable percentages and overspending alerts.',
  },
  {
    icon: Activity,
    title: 'Dynamic Expense & Income Tracker',
    desc: 'Log, categorize, search, and filter transactions with real-time daily, weekly, and monthly breakdowns.',
  },
  {
    icon: Bot,
    title: 'FinWise AI Assistant',
    desc: 'Ask beginner-friendly money questions and get clear, educational guidance—with optional consent-based budget insights.',
  },
  {
    icon: BookOpen,
    title: '10-Module Financial Learning Hub',
    desc: 'Interactive flashcards, real-life examples, quizzes, and achievement badges from budgeting to fraud awareness.',
  },
  {
    icon: Calculator,
    title: '6 Financial Calculators',
    desc: 'Savings, EMI, Simple & Compound Interest, SIP, and Emergency Fund calculators with interactive charts.',
  },
  {
    icon: Target,
    title: 'Smart Savings Goals & Health Score',
    desc: 'Track goal progress and view a transparent 0–100 educational Financial Health Score.',
  },
];

const DEMO_TESTIMONIALS = [
  {
    name: 'Aarav Mehta (Demo User)',
    role: 'Engineering Student',
    quote: 'The 50/30/20 planner and compound interest modules helped me save my first ₹15,000 emergency fund.',
  },
  {
    name: 'Priya Nair (Demo User)',
    role: 'Software Analyst',
    quote: 'Tracking daily expenses in ₹ showed me where my salary was leaking. The visual charts make budgeting effortless.',
  },
  {
    name: 'Rohan & Neha Sharma (Demo Users)',
    role: 'Young Family',
    quote: 'We use the Savings Goals and EMI calculator before every major purchase. Simple, clean, and educational.',
  },
];

export default function LandingPage() {
  useEffect(() => {
    document.title = 'FinWise AI – Smart Financial Literacy & Budget Planner';
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-5">
              <ShieldCheck className="w-4 h-4" /> AI-Powered Financial Literacy & Budgeting
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Take Control of Your Money, Build a Smarter Future.
            </h1>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Learn financial skills, track your spending, plan your budget, and achieve your
              financial goals with intelligent AI-powered guidance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="btn-emerald px-7 py-3.5 text-base">
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Explore Features
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No bank credentials required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 100% private user data
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Beginner-friendly
              </span>
            </div>
          </motion.div>

          <HeroIllustration />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Everything You Need to Master Personal Finance
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Built for students, employees, families, and beginners who want clarity without complexity.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="card-surface p-6 hover:shadow-md transition"
              >
                <div className="w-11 h-11 rounded-xl bg-navy-50 dark:bg-navy-600/20 text-navy-600 dark:text-sky-400 flex items-center justify-center mb-4">
                  <feat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{feat.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Learning & Budget Planner Highlight */}
      <section id="learning" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div className="card-surface p-8 bg-gradient-to-br from-navy-900 to-navy-700 text-white border-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Financial Learning Hub
            </span>
            <h3 className="mt-2 text-2xl font-bold">10 Interactive Modules + Quizzes</h3>
            <p className="mt-3 text-slate-200 text-sm leading-relaxed">
              Learn budgeting, saving, banking, loans, compound interest, inflation, investing basics,
              and fraud awareness with flashcards and earn badges as you progress.
            </p>
            <Link to="/register" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300">
              Start Learning Free <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div id="budget-planner" className="card-surface p-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Smart Budget Planner
            </span>
            <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              How It Works in 3 Simple Steps
            </h3>
            <ol className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <span>Enter your monthly income and customize your 50/30/20 budget rules.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <span>Log your daily income & expenses manually—your data stays 100% private.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-navy-100 dark:bg-navy-600/30 text-navy-700 dark:text-sky-300 font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <span>Track your Financial Health Score, Savings Goals, and ask FinWise Assistant anytime.</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Testimonials (Demo Content) */}
      <section id="about" className="py-16 bg-white dark:bg-slate-900/50 border-t border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 text-xs font-semibold">
              Demo Content • Sample User Stories
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              Designed for Everyday Financial Confidence
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {DEMO_TESTIMONIALS.map((t) => (
              <div key={t.name} className="card-surface p-6">
                <p className="text-sm text-slate-600 dark:text-slate-300 italic">"{t.quote}"</p>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 text-slate-300 py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-white">FinWise AI</span>
            <span className="text-xs text-slate-400">• Educational Financial Literacy Platform</span>
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
            <Link to="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <a
              href="mailto:contact@finwiseai.app"
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <Mail className="w-4 h-4 text-emerald-400" /> contact@finwiseai.app
            </a>
            <Link to="/login" className="hover:text-white transition">
              Login
            </Link>
            <Link to="/register" className="hover:text-white transition">
              Sign Up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
