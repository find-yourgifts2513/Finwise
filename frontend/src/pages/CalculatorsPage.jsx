import React, { useState } from 'react';
import { Info } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { CURRENCIES, formatCurrency } from '../utils/currency';
import {
  calculateSavings,
  calculateEMI,
  calculateSimpleInterest,
  calculateCompoundInterest,
  calculateSIP,
  calculateEmergencyFund,
} from '../utils/calculations';

const TABS = [
  { id: 'savings', label: 'Savings' },
  { id: 'emi', label: 'EMI' },
  { id: 'si', label: 'Simple Interest' },
  { id: 'ci', label: 'Compound Interest' },
  { id: 'sip', label: 'SIP' },
  { id: 'emergency', label: 'Emergency Fund' },
];

export default function CalculatorsPage() {
  const { user } = useAuth();
  const [currency, setCurrency] = useState(user?.preferredCurrency || 'INR');
  const [activeTab, setActiveTab] = useState('savings');

  // State per calculator
  const [savInput, setSavInput] = useState({ initialAmount: 10000, monthlyDeposit: 3000, annualRate: 7, years: 5 });
  const [savRes, setSavRes] = useState(() => calculateSavings({ initialAmount: 10000, monthlyDeposit: 3000, annualRate: 7, years: 5 }));

  const [emiInput, setEmiInput] = useState({ principal: 300000, annualRate: 10, tenureMonths: 36 });
  const [emiRes, setEmiRes] = useState(() => calculateEMI({ principal: 300000, annualRate: 10, tenureMonths: 36 }));

  const [siInput, setSiInput] = useState({ principal: 25000, annualRate: 8, years: 4 });
  const [siRes, setSiRes] = useState(() => calculateSimpleInterest({ principal: 25000, annualRate: 8, years: 4 }));

  const [ciInput, setCiInput] = useState({ principal: 25000, annualRate: 10, years: 10, frequency: 1 });
  const [ciRes, setCiRes] = useState(() => calculateCompoundInterest({ principal: 25000, annualRate: 10, years: 10, frequency: 1 }));

  const [sipInput, setSipInput] = useState({ monthlyInvestment: 5000, annualRate: 12, years: 10 });
  const [sipRes, setSipRes] = useState(() => calculateSIP({ monthlyInvestment: 5000, annualRate: 12, years: 10 }));

  const [emgInput, setEmgInput] = useState({ monthlyEssentials: 20000, monthsCoverage: 6, currentSavings: 40000 });
  const [emgRes, setEmgRes] = useState(() => calculateEmergencyFund({ monthlyEssentials: 20000, monthsCoverage: 6, currentSavings: 40000 }));

  return (
    <DashboardLayout title="Financial Calculators">
      <div className="space-y-6">
        {/* Top Bar: Tabs + Currency Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activeTab === t.id
                    ? 'bg-navy-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="input-field w-full sm:w-44 py-2 text-sm"
            aria-label="Calculator currency"
          >
            {Object.entries(CURRENCIES).map(([code, info]) => (
              <option key={code} value={code}>
                {info.label}
              </option>
            ))}
          </select>
        </div>

        {/* 1. Savings Calculator */}
        {activeTab === 'savings' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSavRes(calculateSavings(savInput));
              }}
              className="card-surface p-6 space-y-4"
            >
              <h2 className="font-bold text-base">Savings Calculator</h2>
              {[
                { key: 'initialAmount', label: 'Initial Savings' },
                { key: 'monthlyDeposit', label: 'Monthly Deposit' },
                { key: 'annualRate', label: 'Expected Annual Rate (%)' },
                { key: 'years', label: 'Time Period (Years)' },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold mb-1">{f.label}</label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    value={savInput[f.key]}
                    onChange={(e) => setSavInput({ ...savInput, [f.key]: e.target.value })}
                    className="input-field"
                  />
                </div>
              ))}
              <button type="submit" className="btn-emerald w-full">
                Calculate Savings
              </button>
            </form>

            <div className="lg:col-span-2 card-surface p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Total Contributed</p>
                  <p className="text-lg font-bold">{formatCurrency(savRes.totalContributed, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-sky-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Estimated Interest</p>
                  <p className="text-lg font-bold text-sky-600">{formatCurrency(savRes.totalInterest, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Estimated Future Value</p>
                  <p className="text-lg font-bold text-emerald-600">{formatCurrency(savRes.futureValue, currency)}</p>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={savRes.yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                    <Area type="monotone" dataKey="totalValue" name="Total Value" stroke="#10b981" fill="#10b98133" />
                    <Area type="monotone" dataKey="contributed" name="Contributed" stroke="#1e3a8a" fill="#1e3a8a22" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500">
                Regular monthly deposits combined with compounding steadily grow your savings over time.
              </p>
            </div>
          </div>
        )}

        {/* 2. EMI Calculator */}
        {activeTab === 'emi' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmiRes(calculateEMI(emiInput));
              }}
              className="card-surface p-6 space-y-4"
            >
              <h2 className="font-bold text-base">Loan EMI Calculator</h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Loan Amount (Principal)</label>
                <input
                  type="number"
                  min="0"
                  value={emiInput.principal}
                  onChange={(e) => setEmiInput({ ...emiInput, principal: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Annual Interest Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={emiInput.annualRate}
                  onChange={(e) => setEmiInput({ ...emiInput, annualRate: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Loan Tenure (Months)</label>
                <input
                  type="number"
                  min="1"
                  value={emiInput.tenureMonths}
                  onChange={(e) => setEmiInput({ ...emiInput, tenureMonths: e.target.value })}
                  className="input-field"
                />
              </div>
              <button type="submit" className="btn-emerald w-full">
                Calculate EMI
              </button>
            </form>

            <div className="lg:col-span-2 card-surface p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-navy-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Monthly EMI</p>
                  <p className="text-lg font-bold text-navy-600 dark:text-sky-400">
                    {formatCurrency(emiRes.emi, currency)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-rose-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Total Interest</p>
                  <p className="text-lg font-bold text-rose-600">{formatCurrency(emiRes.totalInterest, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Total Repayment</p>
                  <p className="text-lg font-bold">{formatCurrency(emiRes.totalPayment, currency)}</p>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={emiRes.chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={85}>
                      <Cell fill="#1e3a8a" />
                      <Cell fill="#f43f5e" />
                    </Pie>
                    <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500">
                Try keeping total monthly EMIs below 30%–35% of your net monthly income for healthy cash flow.
              </p>
            </div>
          </div>
        )}

        {/* 3. Simple Interest */}
        {activeTab === 'si' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSiRes(calculateSimpleInterest(siInput));
              }}
              className="card-surface p-6 space-y-4"
            >
              <h2 className="font-bold text-base">Simple Interest Calculator</h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Principal Amount</label>
                <input type="number" min="0" value={siInput.principal} onChange={(e) => setSiInput({ ...siInput, principal: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Annual Rate (%)</label>
                <input type="number" step="0.1" min="0" value={siInput.annualRate} onChange={(e) => setSiInput({ ...siInput, annualRate: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Time (Years)</label>
                <input type="number" min="1" value={siInput.years} onChange={(e) => setSiInput({ ...siInput, years: e.target.value })} className="input-field" />
              </div>
              <button type="submit" className="btn-emerald w-full">Calculate</button>
            </form>

            <div className="lg:col-span-2 card-surface p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Principal</p>
                  <p className="text-lg font-bold">{formatCurrency(siRes.principal, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-sky-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Simple Interest</p>
                  <p className="text-lg font-bold text-sky-600">{formatCurrency(siRes.totalInterest, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Total Value</p>
                  <p className="text-lg font-bold text-emerald-600">{formatCurrency(siRes.totalAmount, currency)}</p>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={siRes.yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                    <Area type="monotone" dataKey="total" name="Total Amount" stroke="#0ea5e9" fill="#0ea5e933" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500">
                Simple interest grows linearly because interest is calculated only on the initial principal.
              </p>
            </div>
          </div>
        )}

        {/* 4. Compound Interest */}
        {activeTab === 'ci' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCiRes(calculateCompoundInterest(ciInput));
              }}
              className="card-surface p-6 space-y-4"
            >
              <h2 className="font-bold text-base">Compound Interest Calculator</h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Principal Amount</label>
                <input type="number" min="0" value={ciInput.principal} onChange={(e) => setCiInput({ ...ciInput, principal: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Annual Rate (%)</label>
                <input type="number" step="0.1" min="0" value={ciInput.annualRate} onChange={(e) => setCiInput({ ...ciInput, annualRate: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Years</label>
                <input type="number" min="1" value={ciInput.years} onChange={(e) => setCiInput({ ...ciInput, years: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Compounding Frequency</label>
                <select value={ciInput.frequency} onChange={(e) => setCiInput({ ...ciInput, frequency: Number(e.target.value) })} className="input-field">
                  <option value={1}>Annually (1x/yr)</option>
                  <option value={4}>Quarterly (4x/yr)</option>
                  <option value={12}>Monthly (12x/yr)</option>
                </select>
              </div>
              <button type="submit" className="btn-emerald w-full">Calculate</button>
            </form>

            <div className="lg:col-span-2 card-surface p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Principal</p>
                  <p className="text-lg font-bold">{formatCurrency(ciRes.principal, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-sky-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Compound Interest</p>
                  <p className="text-lg font-bold text-sky-600">{formatCurrency(ciRes.totalInterest, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Estimated Total</p>
                  <p className="text-lg font-bold text-emerald-600">{formatCurrency(ciRes.totalAmount, currency)}</p>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ciRes.yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                    <Area type="monotone" dataKey="total" name="Total Amount" stroke="#10b981" fill="#10b98133" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500">
                Compound interest earns interest on previously accumulated interest, creating exponential growth over long horizons.
              </p>
            </div>
          </div>
        )}

        {/* 5. SIP Calculator */}
        {activeTab === 'sip' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSipRes(calculateSIP(sipInput));
              }}
              className="card-surface p-6 space-y-4"
            >
              <h2 className="font-bold text-base">SIP Calculator</h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Monthly Investment</label>
                <input type="number" min="0" value={sipInput.monthlyInvestment} onChange={(e) => setSipInput({ ...sipInput, monthlyInvestment: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Expected Annual Return (%)</label>
                <input type="number" step="0.1" min="0" value={sipInput.annualRate} onChange={(e) => setSipInput({ ...sipInput, annualRate: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Investment Period (Years)</label>
                <input type="number" min="1" value={sipInput.years} onChange={(e) => setSipInput({ ...sipInput, years: e.target.value })} className="input-field" />
              </div>
              <button type="submit" className="btn-emerald w-full">Calculate SIP</button>
            </form>

            <div className="lg:col-span-2 card-surface p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Total Invested</p>
                  <p className="text-lg font-bold">{formatCurrency(sipRes.totalInvested, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-sky-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Estimated Gains</p>
                  <p className="text-lg font-bold text-sky-600">{formatCurrency(sipRes.estimatedReturns, currency)}</p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Estimated Corpus</p>
                  <p className="text-lg font-bold text-emerald-600">{formatCurrency(sipRes.futureValue, currency)}</p>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sipRes.yearlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                    <Area type="monotone" dataKey="estimatedValue" name="Estimated Corpus" stroke="#10b981" fill="#10b98133" />
                    <Area type="monotone" dataKey="invested" name="Invested" stroke="#1e3a8a" fill="#1e3a8a22" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500">
                Systematic monthly investing helps build long-term discipline. Market-linked returns are not guaranteed.
              </p>
            </div>
          </div>
        )}

        {/* 6. Emergency Fund Calculator */}
        {activeTab === 'emergency' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmgRes(calculateEmergencyFund(emgInput));
              }}
              className="card-surface p-6 space-y-4"
            >
              <h2 className="font-bold text-base">Emergency Fund Calculator</h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Monthly Essential Expenses</label>
                <input type="number" min="0" value={emgInput.monthlyEssentials} onChange={(e) => setEmgInput({ ...emgInput, monthlyEssentials: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Target Coverage (Months)</label>
                <input type="number" min="1" max="24" value={emgInput.monthsCoverage} onChange={(e) => setEmgInput({ ...emgInput, monthsCoverage: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Current Emergency Savings</label>
                <input type="number" min="0" value={emgInput.currentSavings} onChange={(e) => setEmgInput({ ...emgInput, currentSavings: e.target.value })} className="input-field" />
              </div>
              <button type="submit" className="btn-emerald w-full">Calculate Target</button>
            </form>

            <div className="lg:col-span-2 card-surface p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-navy-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Recommended Target</p>
                  <p className="text-lg font-bold text-navy-600 dark:text-sky-400">
                    {formatCurrency(emgRes.recommendedTarget, currency)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Current Coverage</p>
                  <p className="text-lg font-bold text-emerald-600">{emgRes.coverageMonths} months</p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-slate-800">
                  <p className="text-xs text-slate-500">Remaining Needed</p>
                  <p className="text-lg font-bold text-amber-600">{formatCurrency(emgRes.shortfall, currency)}</p>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={emgRes.chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={85}>
                      <Cell fill="#10b981" />
                      <Cell fill="#cbd5e1" />
                    </Pie>
                    <Tooltip formatter={(v) => formatCurrency(v, currency)} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-slate-500">
                Most financial educators recommend 3–6 months of essential living expenses in an accessible, safe account.
              </p>
            </div>
          </div>
        )}

        {/* Estimate Disclaimer */}
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-2.5 text-xs text-slate-500">
          <Info className="w-4 h-4 shrink-0 text-sky-500" />
          <span>
            All calculator outputs are mathematical <strong>estimates</strong> for educational planning only and do not represent guaranteed financial or investment returns.
          </span>
        </div>
      </div>
    </DashboardLayout>
  );
}
