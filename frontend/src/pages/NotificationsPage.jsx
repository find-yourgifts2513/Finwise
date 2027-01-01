import React, { useEffect, useState } from 'react';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import EmptyState from '../components/common/EmptyState';
import api from '../services/api';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.notifications);
    } catch {
      toast.error('Failed to load alerts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      toast.success('Alert marked as read.');
      fetchNotifications();
    } catch {
      toast.error('Failed to mark alert as read.');
    }
  };

  const markAll = async () => {
    try {
      await api.put('/notifications/read-all');
      toast.success('All alerts marked as read.');
      fetchNotifications();
    } catch {
      toast.error('Failed to mark all alerts as read.');
    }
  };

  const removeAlert = async (id) => {
    try {
      await api.delete(`/notifications/${id}`);
      toast.success('Alert removed.');
      fetchNotifications();
    } catch {
      toast.error('Failed to remove alert.');
    }
  };

  return (
    <DashboardLayout title="Smart Alerts & Notifications">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Alerts are generated automatically from your real budget, spending, goals, and learning progress.
          </p>
          {notifications.some((n) => !n.isRead) && (
            <button onClick={markAll} className="btn-primary text-xs py-2 px-4">
              <CheckCheck className="w-4 h-4" /> Mark All Read
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-sm text-slate-400">Loading alerts...</p>
        ) : notifications.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="You're all caught up!"
            description="No alerts right now. We'll notify you if a budget limit is exceeded or a goal deadline approaches."
          />
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n._id}
                className={`card-surface p-4 flex items-start justify-between gap-4 ${
                  !n.isRead ? 'border-l-4 border-l-emerald-500' : 'opacity-80'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{n.title}</span>
                    {!n.isRead && (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-700">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{n.message}</p>
                  <p className="text-[11px] text-slate-400 mt-1.5">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!n.isRead && (
                    <button
                      onClick={() => markRead(n._id)}
                      className="text-xs font-semibold text-sky-600 hover:underline"
                    >
                      Mark read
                    </button>
                  )}
                  <button
                    onClick={() => removeAlert(n._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                    aria-label="Delete notification"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
