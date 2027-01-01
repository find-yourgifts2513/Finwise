import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Home, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function NotFoundPage() {
  const { user } = useAuth();

  useEffect(() => {
    document.title = '404 Page Not Found | FinWise AI';
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center px-4 py-12 text-center">
      <Link to="/" className="flex items-center gap-2.5 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-600 via-sky-500 to-emerald-500 flex items-center justify-center shadow-sm">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <span className="font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
          FinWise <span className="text-emerald-600">AI</span>
        </span>
      </Link>

      <div className="card-surface p-8 sm:p-10 max-w-md w-full space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">Error 404</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Page Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            The page you are looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link to="/" className="btn-primary flex-1">
            <Home className="w-4 h-4" /> Go Home
          </Link>
          {user && (
            <Link to="/dashboard" className="btn-emerald flex-1">
              <ArrowLeft className="w-4 h-4" /> Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
