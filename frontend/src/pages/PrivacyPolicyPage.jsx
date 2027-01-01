import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy | FinWise AI';
  }, []);
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4">
      <div className="max-w-3xl mx-auto card-surface p-8 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-navy-600 dark:text-sky-400 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-emerald-600" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            FinWise AI Privacy & Security Policy
          </h1>
        </div>

        <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            <strong>1. No Bank Credentials Collected:</strong> FinWise AI does not connect to real
            bank accounts and never collects or stores bank passwords, OTPs, UPI PINs, or card CVVs.
            All financial entries are manually recorded by you.
          </p>
          <p>
            <strong>2. Private User Data Isolation:</strong> Every transaction, budget, savings goal,
            and quiz progress record is strictly isolated to your authenticated user ID. No other user
            can access your financial records.
          </p>
          <p>
            <strong>3. AI Assistant Consent:</strong> Your personal financial summary is never sent to
            an external AI provider unless you explicitly enable AI Data Consent in your settings and
            opt-in per chat session.
          </p>
          <p>
            <strong>4. Educational Purpose:</strong> FinWise AI provides financial literacy education,
            calculators, and budgeting indicators. The Financial Health Score is an educational
            budgeting indicator, not a credit score or certified financial advice.
          </p>
          <p>
            <strong>5. Data Export & Account Deletion:</strong> You may export your complete financial
            data in JSON format or permanently delete your account and all associated records at any
            time from Profile & Settings.
          </p>
        </div>
      </div>
    </div>
  );
}
