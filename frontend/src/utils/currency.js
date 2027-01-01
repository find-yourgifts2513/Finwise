export const CURRENCIES = {
  INR: { symbol: '₹', locale: 'en-IN', label: 'Indian Rupee (₹)' },
  USD: { symbol: '$', locale: 'en-US', label: 'US Dollar ($)' },
  EUR: { symbol: '€', locale: 'de-DE', label: 'Euro (€)' },
  GBP: { symbol: '£', locale: 'en-GB', label: 'British Pound (£)' },
};

export function formatCurrency(amount, currency = 'INR') {
  const cfg = CURRENCIES[currency] || CURRENCIES.INR;
  const num = Number(amount) || 0;
  return `${cfg.symbol}${num.toLocaleString(cfg.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function getCurrencySymbol(currency = 'INR') {
  return (CURRENCIES[currency] || CURRENCIES.INR).symbol;
}
