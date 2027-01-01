import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, KeyRound, Save, Trash2, UserCog } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { CURRENCIES } from '../utils/currency';

export default function SettingsPage() {
  const { user, updateUserState, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    fullName: user?.fullName || '',
    preferredCurrency: user?.preferredCurrency || 'INR',
    monthlyIncome: user?.monthlyIncome || 0,
    budgetRule: user?.budgetRule || { needs: 50, wants: 30, savings: 20 },
    notificationPreferences: user?.notificationPreferences || {
      budgetAlerts: true,
      goalReminders: true,
      learningAchievements: true,
      weeklyDigest: true,
    },
    aiDataConsent: Boolean(user?.aiDataConsent),
  });

  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [saving, setSaving] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    const sum =
      Number(profile.budgetRule.needs) +
      Number(profile.budgetRule.wants) +
      Number(profile.budgetRule.savings);
    if (sum !== 100) {
      return toast.error('Budget rule percentages must total 100%.');
    }

    setSaving(true);
    try {
      const res = await api.put('/auth/profile', profile);
      updateUserState(res.data.user);
      toast.success('Profile & preferences saved!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/password', passwords);
      toast.success('Password changed successfully!');
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not change password.');
    }
  };

  const handleExport = async () => {
    try {
      const res = await api.get('/auth/export');
      const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `finwise-export-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Data exported!');
    } catch {
      toast.error('Failed to export data.');
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('Are you sure? This will permanently delete your account and all financial data.')) {
      return;
    }
    try {
      await api.delete('/auth/account');
      logout();
      toast.success('Account deleted.');
      navigate('/');
    } catch {
      toast.error('Failed to delete account.');
    }
  };

  return (
    <DashboardLayout title="Profile & Settings">
      <div className="space-y-6 max-w-4xl">
        {/* Profile & Preferences */}
        <form onSubmit={handleSaveProfile} className="card-surface p-6 space-y-5">
          <h2 className="text-base font-bold flex items-center gap-2">
            <UserCog className="w-4 h-4 text-emerald-500" /> Profile & Financial Preferences
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Email (Read-only)</label>
              <input type="email" value={user?.email || ''} disabled className="input-field opacity-60" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Preferred Currency</label>
              <select
                value={profile.preferredCurrency}
                onChange={(e) => setProfile({ ...profile, preferredCurrency: e.target.value })}
                className="input-field"
              >
                {Object.entries(CURRENCIES).map(([code, info]) => (
                  <option key={code} value={code}>
                    {info.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Default Monthly Income</label>
              <input
                type="number"
                min="0"
                value={profile.monthlyIncome}
                onChange={(e) => setProfile({ ...profile, monthlyIncome: Number(e.target.value) || 0 })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold mb-2">Default Budget Rule (%)</p>
            <div className="grid grid-cols-3 gap-3 max-w-md">
              {['needs', 'wants', 'savings'].map((k) => (
                <div key={k}>
                  <label className="block text-[11px] text-slate-500 capitalize mb-1">{k}</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={profile.budgetRule[k]}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        budgetRule: { ...profile.budgetRule, [k]: Number(e.target.value) || 0 },
                      })
                    }
                    className="input-field py-2 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold">Notifications & AI Privacy</p>
            {[
              { key: 'budgetAlerts', label: 'Budget limit & overspending alerts' },
              { key: 'goalReminders', label: 'Upcoming savings goal reminders' },
              { key: 'learningAchievements', label: 'Learning module badge notifications' },
            ].map((item) => (
              <label key={item.key} className="flex items-center gap-2.5 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(profile.notificationPreferences[item.key])}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      notificationPreferences: {
                        ...profile.notificationPreferences,
                        [item.key]: e.target.checked,
                      },
                    })
                  }
                />
                <span>{item.label}</span>
              </label>
            ))}

            <label className="flex items-center gap-2.5 text-sm cursor-pointer pt-1 text-emerald-700 dark:text-emerald-300 font-medium">
              <input
                type="checkbox"
                checked={profile.aiDataConsent}
                onChange={(e) => setProfile({ ...profile, aiDataConsent: e.target.checked })}
              />
              <span>
                AI Data Consent: Allow FinWise Assistant to use my monthly summary for personalized budgeting tips
              </span>
            </label>
          </div>

          <button type="submit" disabled={saving} className="btn-emerald">
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Preferences'}
          </button>
        </form>

        {/* Password Change */}
        <form onSubmit={handleChangePassword} className="card-surface p-6 space-y-4">
          <h2 className="text-base font-bold flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-sky-500" /> Change Password
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              placeholder="Current password"
              className="input-field"
              required
            />
            <input
              type="password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              placeholder="New password (min 6 chars)"
              className="input-field"
              required
            />
          </div>
          <button type="submit" className="btn-primary text-sm">
            Update Password
          </button>
        </form>

        {/* Data Export & Account Deletion */}
        <div className="card-surface p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold">Data Export & Account Management</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Download your complete FinWise financial records or permanently delete your account.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Download className="w-4 h-4" /> Export JSON Data
            </button>
            <button
              type="button"
              onClick={handleDeleteAccount}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold"
            >
              <Trash2 className="w-4 h-4" /> Delete Account
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
