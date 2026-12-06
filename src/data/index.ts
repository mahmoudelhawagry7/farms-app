export type Cycle = {
  id: string;
  name: string;
  type: 'فراخ' | 'بط';
  startDate: string;
  chicks: number;
  chickPrice: number;
  remaining: number;
  cost: number;
  sales: number;
  profit: number;
  mortality: number;
  avgWeight: number | null;
  feedKg: number;
  ageDays: number;
};

export const activeCycle: Cycle = {
  id: 'manfaz_db',
  name: 'manfaz_db',
  type: 'فراخ',
  startDate: '2026-11-11',
  chicks: 200,
  chickPrice: 2500,
  remaining: 200,
  cost: 502000,
  sales: 0,
  profit: -502000,
  mortality: 0,
  avgWeight: null,
  feedKg: 500,
  ageDays: 14,
};

export const cycles: Cycle[] = [activeCycle];

export const expenses = [
  { id: '1', cycle: 'manfaz_db', item: 'علف', amount: 500000, date: '2026-11-11', payment: 'كاش', qty: '25 كجم' },
];

export const sales = [
  { id: '1', cycle: 'manfaz_db', buyer: 'أحمد السيد', kg: 420, price: 31500, date: '2026-11-25', collected: true },
  { id: '2', cycle: 'manfaz_db', buyer: 'محمود علي', kg: 380, price: 28500, date: '2026-11-24', collected: false },
];

export const expenseItems = ['علف', 'كتاكيت', 'أدوية', 'عمالة', 'كهرباء', 'نقل', 'أخرى'];
export const paymentMethods = ['كاش', 'فودافون كاش', 'تحويل بنكي', 'آجل'];
export const weightLogs = [
  { id: '1', date: '2026-11-18', avgWeight: 0.62, sample: 20 },
  { id: '2', date: '2026-11-25', avgWeight: 1.05, sample: 25 },
];

export const reminders = [
  { day: 12, title: 'تحسين', note: 'تحسين التهوية' },
  { day: 25, title: 'تحصين', note: 'جرعة التحصين الثانية' },
];

export const poultryPrices = [
  { kind: 'فراخ بيضاء', price: '62.00', unit: 'ج.م / كجم' },
  { kind: 'فراخ بلدي', price: '78.00', unit: 'ج.م / كجم' },
];

export const money = (n: number) => {
  const abs = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const num = '\u202A' + (n < 0 ? '-' : '') + abs + '\u202C';
  return num + ' ر.م';
};
