import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Lightbulb, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/currency';

const CATEGORY_FIELDS = [
  { key: 'rent', label: 'Rent' },
  { key: 'food', label: 'Food Expenses' },
  { key: 'transportation', label: 'Transportation' },
  { key: 'education', label: 'Education' },
  { key: 'shopping', label: 'Shopping' },
  { key: 'entertainment', label: 'Entertainment' },
  { key: 'healthcare', label: 'Healthcare' },
  { key: 'bills', label: 'Bills & Utilities' },
  { key: 'others', label: 'Other Expenses' },
];

export default function BudgetPlannerPage() {
  const { user } = useAuth();
  const currency = user?.preferredCurrency || 'INR';

  const currentMonth = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
  const [month, setMonth] = useState(currentMonth);
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [rule, setRule] = useState({ needs: 50, wants: 30, savings: 20 });
  const [plannedCategories, setPlannedCategories] = useState({
    rent: 0,
    food: 0,
    transportation: 0,
    education: 0,
    shopping: 0,
    entertainment: 0,
    healthcare: 0,
    bills: 0,
    others: 0,
  });
  const [summary, setSummary] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadBudget = async (targetMonth) => {
    try {
      const res = await api.get('/budgets', { params: { month: targetMonth } });
      const data = res.data;
      setSummary(data);
      setMonthlyIncome(data.budget?.monthlyIncome ?? data.income ?? 0);
      setRule(data.rule || { needs: 50, wants: 30, savings: 20 });
      if (data.budget?.plannedCategories) {
        setPlannedCategories(data.budget.plannedCategories);
      }
    } catch {
      toast.error('Failed to load budget data.');
    }
  };

  useEffect(() => {
    loadBudget(month);
  }, [month]);

  const ruleTotal = Number(rule.needs) + Number(rule.wants) + Number(rule.savings);

  const recommendedNeeds = Math.round((monthlyIncome * Number(rule.needs)) / 100);
  const recommendedWants = Math.round((monthlyIncome * Number(rule.wants)) / 100);
  const recommendedSavings = Math.round((monthlyIncome * Number(rule.savings)) / 100);

  const handleSave = async (e) => {
    e.preventDefault();
    if (ruleTotal !== 100) {
      return toast.error('Needs + Wants + Savings percentages must equal 100%.');
    }
    setSaving(true);
    try {
      const res = await api.post('/budgets', {
        month,
        monthlyIncome: Number(monthlyIncome),
        rule,
        plannedCategories,
      });
      setSummary(res.data);
      toast.success('Smart budget saved!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save budget.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout title="Smart Budget Planner">
      <form onSubmit={handleSave} className="space-y-6">
        {/* Income & 50/30/20 Rule Config */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card-surface p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold">Monthly Income & Period</h2>
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="input-field w-full sm:w-40 py-1.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Monthly Income</label>
              <input
                type="number"
                min="0"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Number(e.target.value) || 0)}
                className="input-field text-lg font-bold"
                placeholder="e.g. 30000"
              />
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold">Customize 50/30/20 Rule (%)</span>
                <span
                  className={`text-xs font-bold ${
                    ruleTotal === 100 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  Total: {ruleTotal}%
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { key: 'needs', label: 'Needs %' },
                  { key: 'wants', label: 'Wants %' },
                  { key: 'savings', label: 'Savings %' },
                ].map((item) => (
                  <div key={item.key}>
                    <label className="block text-[11px] text-slate-500 mb-1">{item.label}</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={rule[item.key]}
                      onChange={(e) => setRule({ ...rule, [item.key]: Number(e.target.value) || 0 })}
                      className="input-field py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Split */}
          <div className="card-surface p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold mb-4">Recommended Budget Allocation</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-navy-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Needs ({rule.needs}%)</p>
                  <p className="text-lg font-bold text-navy-600 dark:text-sky-400 mt-1">
                    {formatCurrency(recommendedNeeds, currency)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-sky-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Wants ({rule.wants}%)</p>
                  <p className="text-lg font-bold text-sky-600 dark:text-sky-300 mt-1">
                    {formatCurrency(recommendedWants, currency)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Savings ({rule.savings}%)</p>
                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                    {formatCurrency(recommendedSavings, currency)}
                  </p>
                </div>
              </div>
            </div>

            {summary && (
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-slate-400">Total Planned</span>
                  <p className="font-bold text-sm">{formatCurrency(summary.totalPlanned, currency)}</p>
                </div>
                <div>
                  <span className="text-slate-400">Actual Spent</span>
                  <p className="font-bold text-sm text-rose-600">
                    {formatCurrency(summary.totalActualExpenses, currency)}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Remaining Income</span>
                  <p className="font-bold text-sm text-emerald-600">
                    {formatCurrency(summary.remainingIncome, currency)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Category Planned Budgets */}
        <div className="card-surface p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold">Planned Category Limits vs Actual Spending</h2>
            <button type="submit" disabled={saving || ruleTotal !== 100} className="btn-emerald text-sm">
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Budget Plan'}
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORY_FIELDS.map(({ key, label }) => {
              const comp = summary?.categoryComparison?.find((c) => c.key === key);
              const actual = comp?.actual || 0;
              const planned = Number(plannedCategories[key]) || 0;
              const pct = planned > 0 ? Math.min(100, Math.round((actual / planned) * 100)) : 0;
              const exceeded = planned > 0 && actual > planned;

              return (
                <div key={key} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold">{label}</label>
                    {exceeded ? (
                      <span className="text-[11px] font-bold text-rose-600 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> Over
                      </span>
                    ) : planned > 0 ? (
                      <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> On Track
                      </span>
                    ) : null}
                  </div>

                  <input
                    type="number"
                    min="0"
                    value={plannedCategories[key]}
                    onChange={(e) =>
                      setPlannedCategories({
                        ...plannedCategories,
                        [key]: Number(e.target.value) || 0,
                      })
                    }
                    className="input-field py-2 text-sm"
                    placeholder="Planned limit"
                  />

                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${exceeded ? 'bg-rose-500' : 'bg-emerald-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Spent: {formatCurrency(actual, currency)}</span>
                    <span>
                      Left: {formatCurrency(Math.max(0, planned - actual), currency)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Warnings & Savings Opportunities */}
        {summary && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-surface p-5">
              <h3 className="text-sm font-bold flex items-center gap-2 text-rose-600 mb-3">
                <AlertTriangle className="w-4 h-4" /> Budget Warnings
              </h3>
              {summary.warnings.length === 0 ? (
                <p className="text-sm text-slate-500">No category limits exceeded this month.</p>
              ) : (
                <ul className="space-y-2 text-sm text-rose-700 dark:text-rose-300">
                  {summary.warnings.map((w, i) => (
                    <li key={i}>• {w}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="card-surface p-5">
              <h3 className="text-sm font-bold flex items-center gap-2 text-emerald-600 mb-3">
                <Lightbulb className="w-4 h-4" /> Savings Opportunities
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {summary.opportunities.map((op, i) => (
                  <li key={i}>• {op}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </form>
    </DashboardLayout>
  );
}
