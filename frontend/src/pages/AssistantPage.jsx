import React, { useState } from 'react';
import { Bot, Send, ShieldCheck, Sparkles, User } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const EXAMPLE_QUESTIONS = [
  'How can I save ₹5,000 every month?',
  'Explain compound interest in simple words.',
  'How should I manage a ₹25,000 salary?',
  'How can students reduce unnecessary expenses?',
  'Why is an emergency fund important?',
];

export default function AssistantPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hello! I am **FinWise Assistant**. Ask me anything about budgeting, saving money, emergency funds, compound interest, inflation, or debt management.\n\n*Note: I provide educational financial literacy information, not certified financial advice. I will never ask for bank passwords, OTPs, or PINs.*',
    },
  ]);
  const [input, setInput] = useState('');
  const [shareContext, setShareContext] = useState(Boolean(user?.aiDataConsent));
  const [sending, setSending] = useState(false);

  const sendMessage = async (textToSend) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || sending) return;

    setMessages((prev) => [...prev, { role: 'user', content: clean }]);
    setInput('');
    setSending(true);

    try {
      const res = await api.post('/ai/chat', {
        message: clean,
        shareFinancialContext: shareContext && Boolean(user?.aiDataConsent),
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res.data.reply,
          source: res.data.source,
          usedPersonalContext: res.data.usedPersonalContext,
        },
      ]);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to reach FinWise Assistant.');
    } finally {
      setSending(false);
    }
  };

  return (
    <DashboardLayout title="FinWise Assistant">
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar: Example Prompts & Privacy Consent */}
        <div className="space-y-4">
          <div className="card-surface p-5 space-y-3">
            <h2 className="text-sm font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-500" /> Example Questions
            </h2>
            <div className="space-y-2">
              {EXAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="w-full text-left p-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-sky-500/15 hover:text-navy-600 dark:hover:text-sky-300 transition border border-slate-200/70 dark:border-slate-700"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="card-surface p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Privacy & Consent
            </h3>
            <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={shareContext && Boolean(user?.aiDataConsent)}
                disabled={!user?.aiDataConsent}
                onChange={(e) => setShareContext(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                Include my authorized monthly summary for personalized budgeting tips.
                {!user?.aiDataConsent && (
                  <span className="block text-[11px] text-amber-600 mt-1">
                    Enable "AI Data Consent" in Profile & Settings first.
                  </span>
                )}
              </span>
            </label>
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-3 card-surface flex flex-col h-[70vh] min-h-[500px]">
          <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold">FinWise Assistant</p>
                <p className="text-[11px] text-slate-400">Educational Financial Literacy Guide</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-navy-600 text-white flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap break-words leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-navy-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {sending && (
              <div className="text-xs text-slate-400 italic">FinWise Assistant is thinking...</div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about budgeting, compound interest, emergency funds..."
              className="input-field flex-1"
            />
            <button type="submit" disabled={sending || !input.trim()} className="btn-emerald px-5">
              <Send className="w-4 h-4" />
              Send
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
