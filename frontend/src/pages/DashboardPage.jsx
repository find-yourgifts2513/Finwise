import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet,
  TrendingDown,
  TrendingUp,
  PiggyBank,
  Gauge,
  HeartPulse,
  Sparkles,
  Bell,
  PlusCircle,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/common/StatCard';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/currency';

const PIE_COLORS = ['#1e3a8a', '#10b981', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#f43f5e', '#64748b'];

export default function DashboardPage() {
  const { user } = useAuth();
  const currency = user?.preferredCurrency || 'INR';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/dashboard/summary')
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <DashboardLayout title="Personal Financial Dashboard">
        <LoadingSkeleton rows={6} />
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout title="Personal Financial Dashboard">
        <div className="card-surface p-6 text-rose-600">{error || 'Unable to load summary.'}</div>
      </DashboardLayout>
    );
  }

  const { cards, healthScore, healthHistory, charts, recentTransactions, savingsProgress, smartInsights, alerts } = data;

  return (
    <DashboardLayout title="Personal Financial Dashboard">
      <div className="space-y-6">
        {/* Top 6 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard
            title="Total Monthly Income"
            value={formatCurrency(cards.totalMonthlyIncome, currency)}
            subtitle="Current month income"
            icon={Wallet}
            color="navy"
          />
          <StatCard
            title="Total Monthly Expenses"
            value={formatCurrency(cards.monthlyExpenses, currency)}
            subtitle="Current month spending"
            icon={TrendingDown}
            color="rose"
          />
          <StatCard
            title="Available Balance"
            value={formatCurrency(cards.availableBalance, currency)}
            subtitle="Income minus expenses"
            icon={TrendingUp}
            color="sky"
          />
          <StatCard
            title="Monthly Savings"
            value={formatCurrency(cards.monthlySavings, currency)}
            subtitle="Net saved this month"
            icon={PiggyBank}
            color="emerald"
          />
          <StatCard
            title="Budget Utilization"
            value={`${cards.budgetUtilization}%`}
            subtitle={cards.budgetUtilization > 100 ? 'Over planned budget' : 'Within planned budget'}
            icon={Gauge}
            color={cards.budgetUtilization > 100 ? 'rose' : 'amber'}
          />
          <StatCard
            title="Financial Health Score"
            value={`${cards.financialHealthScore} / 100`}
            subtitle={healthScore.label}
            icon={HeartPulse}
            color="emerald"
            badge="Educational Indicator"
          />
        </div>

        {/* Charts Row 1: Income vs Expense & Expense Category Pie */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card-surface p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Income vs Expense (Last 6 Months)
              </h2>
              <Link to="/transactions" className="text-xs font-semibold text-sky-600 hover:underline flex items-center gap-1">
                <PlusCircle className="w-3.5 h-3.5" /> Add Transaction
              </Link>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.incomeVsExpense}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                  <Legend />
                  <Bar dataKey="income" name="Income" fill="#10b981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="expense" name="Expense" fill="#1e3a8a" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-surface p-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Expense Breakdown
            </h2>
            {charts.expensePieData.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-sm text-slate-400 text-center">
                No expenses recorded this month yet.
              </div>
            ) : (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={charts.expensePieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      innerRadius={48}
                      outerRadius={80}
                      paddingAngle={3}
                    >
                      {charts.expensePieData.map((_, idx) => (
                        <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Charts Row 2: Spending Trend & Financial Health Score Breakdown */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card-surface p-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Monthly Spending Trend
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={charts.spendingTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                  <Line
                    type="monotone"
                    dataKey="spending"
                    name="Spending"
                    stroke="#0ea5e9"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-surface p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Financial Health Score Breakdown
              </h2>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                {healthScore.overallScore}/100 ({healthScore.label})
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                { label: 'Savings Rate', val: healthScore.breakdown.savingsRateScore },
                { label: 'Budget Adherence', val: healthScore.breakdown.budgetAdherenceScore },
                { label: 'Expense Ratio', val: healthScore.breakdown.expenseRatioScore },
                { label: 'Emergency Savings', val: healthScore.breakdown.emergencyFundScore },
              ].map((item) => (
                <div key={item.label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                  <div className="flex justify-between font-medium mb-1">
                    <span>{item.label}</span>
                    <span>{item.val}/25</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${(item.val / 25) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
              {healthScore.suggestions.slice(0, 2).map((s, i) => (
                <p key={i}>• {s}</p>
              ))}
            </div>

            {healthHistory.length > 0 && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3 overflow-x-auto text-xs">
                <span className="text-slate-400 shrink-0">History:</span>
                {healthHistory.map((h) => (
                  <span
                    key={h._id}
                    className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-medium shrink-0"
                  >
                    {h.month}: {h.overallScore}
                  </span>
                ))}
              </div>
            )}

            <p className="flex items-start gap-1.5 text-[11px] text-slate-400">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              {healthScore.disclaimer}
            </p>
          </div>
        </div>

        {/* Bottom Row: Recent Transactions, Savings Progress, Smart Insights & Alerts */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold">Recent Transactions</h2>
              <Link to="/transactions" className="text-xs font-semibold text-sky-600 hover:underline">
                View All
              </Link>
            </div>
            {recentTransactions.length === 0 ? (
              <p className="text-sm text-slate-400 py-6 text-center">No transactions yet.</p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentTransactions.map((tx) => (
                  <div key={tx._id} className="py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">
                        {tx.description || tx.category}
                      </p>
                      <p className="text-xs text-slate-400">
                        {tx.category} • {new Date(tx.date).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`text-sm font-bold shrink-0 ${
                        tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'}
                      {formatCurrency(tx.amount, currency)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card-surface p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold">Savings Goals Progress</h2>
                <Link to="/goals" className="text-xs font-semibold text-sky-600 hover:underline">
                  Manage
                </Link>
              </div>
              <p className="text-2xl font-bold text-emerald-600">
                {formatCurrency(savingsProgress.totalSaved, currency)}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                of {formatCurrency(savingsProgress.totalTarget, currency)} across{' '}
                {savingsProgress.goalsCount} goal(s)
              </p>
              <div className="mt-4 h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${savingsProgress.percentage}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-right text-emerald-600">
                {savingsProgress.percentage}% Funded
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-sky-500" /> Smart Insights
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {smartInsights.map((ins, i) => (
                  <li key={i}>• {ins}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-amber-500" /> Budget Alerts
              </h2>
              <Link to="/notifications" className="text-xs font-semibold text-sky-600 hover:underline">
                All Alerts
              </Link>
            </div>
            {alerts.length === 0 ? (
              <p className="text-sm text-slate-400 py-6 text-center">No active alerts.</p>
            ) : (
              <div className="space-y-2.5">
                {alerts.map((a) => (
                  <div
                    key={a._id}
                    className={`p-3 rounded-xl text-xs border ${
                      a.severity === 'danger'
                        ? 'bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30 text-rose-800 dark:text-rose-200'
                        : a.severity === 'warning'
                        ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-200'
                        : 'bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/30 text-sky-800 dark:text-sky-200'
                    }`}
                  >
                    <p className="font-semibold">{a.title}</p>
                    <p className="mt-0.5 opacity-90">{a.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
