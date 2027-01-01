import React, { useEffect, useState } from 'react';
import { Target, Plus, Trash2, Coins } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import EmptyState from '../components/common/EmptyState';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/currency';

const GOAL_CATEGORIES = ['Emergency Fund', 'Education', 'Gadget', 'Travel', 'Vehicle', 'Home', 'Other'];

export default function GoalsPage() {
  const { user } = useAuth();
  const currency = user?.preferredCurrency || 'INR';

  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: '',
    category: 'Emergency Fund',
    targetAmount: '',
    currentSavings: '',
    targetDate: '',
  });
  const [saving, setSaving] = useState(false);

  const fetchGoals = async () => {
    try {
      const res = await api.get('/goals');
      setGoals(res.data.goals);
    } catch {
      toast.error('Failed to load savings goals.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.targetAmount || !form.targetDate) {
      return toast.error('Please fill in goal name, target amount, and target date.');
    }
    setSaving(true);
    try {
      await api.post('/goals', form);
      toast.success('Savings goal created!');
      setForm({
        name: '',
        category: 'Emergency Fund',
        targetAmount: '',
        currentSavings: '',
        targetDate: '',
      });
      fetchGoals();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create goal.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddFunds = async (goalId, amount) => {
    const val = Number(amount);
    if (!val || val <= 0) return;
    try {
      await api.put(`/goals/${goalId}`, { addAmount: val });
      toast.success(`Added ${formatCurrency(val, currency)} to goal!`);
      fetchGoals();
    } catch {
      toast.error('Failed to update goal savings.');
    }
  };

  const handleDelete = async (goalId) => {
    try {
      await api.delete(`/goals/${goalId}`);
      toast.success('Goal deleted.');
      fetchGoals();
    } catch {
      toast.error('Failed to delete goal.');
    }
  };

  return (
    <DashboardLayout title="Smart Savings Goals">
      <div className="space-y-6">
        {/* Create Goal Form */}
        <form onSubmit={handleCreate} className="card-surface p-6">
          <h2 className="text-base font-bold mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-500" /> Create New Savings Goal
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Goal name (e.g. Buy a Laptop)"
              className="input-field"
              required
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="input-field"
            >
              {GOAL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={form.targetAmount}
              onChange={(e) => setForm({ ...form, targetAmount: e.target.value })}
              placeholder="Target amount"
              className="input-field"
              required
            />
            <input
              type="number"
              min="0"
              value={form.currentSavings}
              onChange={(e) => setForm({ ...form, currentSavings: e.target.value })}
              placeholder="Current savings (optional)"
              className="input-field"
            />
            <input
              type="date"
              value={form.targetDate}
              onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div className="mt-4 flex justify-end">
            <button type="submit" disabled={saving} className="btn-emerald">
              {saving ? 'Creating...' : 'Create Goal'}
            </button>
          </div>
        </form>

        {/* Goals Grid */}
        {loading ? (
          <p className="text-sm text-slate-400">Loading goals...</p>
        ) : goals.length === 0 ? (
          <EmptyState
            icon={Target}
            title="No savings goals yet"
            description="Create a goal like Emergency Fund, Education, or Laptop to see how much to save each month."
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((g) => (
              <div key={g._id} className="card-surface p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300">
                        {g.category}
                      </span>
                      <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                        {g.name}
                      </h3>
                    </div>
                    <button
                      onClick={() => handleDelete(g._id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                      aria-label="Delete goal"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between text-sm font-semibold mb-1.5">
                      <span>{formatCurrency(g.currentSavings, currency)}</span>
                      <span className="text-slate-400">
                        of {formatCurrency(g.targetAmount, currency)}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${g.progressPercentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 mt-1.5">
                      <span>{g.progressPercentage}% completed</span>
                      <span>Due {new Date(g.targetDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs space-y-1">
                    <p>
                      Remaining:{' '}
                      <strong>{formatCurrency(g.remainingAmount, currency)}</strong>
                    </p>
                    <p>
                      Monthly Savings Required:{' '}
                      <strong className="text-emerald-600">
                        {formatCurrency(g.monthlySavingsRequired, currency)}/mo
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  {[500, 1000, 2500].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleAddFunds(g._id, amt)}
                      className="flex-1 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-300 transition flex items-center justify-center gap-1"
                    >
                      <Coins className="w-3 h-3" /> +{formatCurrency(amt, currency)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
