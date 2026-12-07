export type Cycle = {
  id: string;
  name: string;
  type: string;
  start: string;
  birds: number;
  chickPrice: number;
  notes?: string;
  active: boolean;
};

export type Sale = {
  id: string;
  cycle: string;
  buyer: string;
  kg: number;
  birds: number;
  pricePerKg: number;
  method: string;
  date: string;
  notes?: string;
};

export type CycleExpense = {
  id: string;
  cycle: string;
  item: string;
  qty: number;
  unit: string;
  total: number;
  method: string;
  date: string;
  notes?: string;
};

export type GeneralExpense = {
  id: string;
  item: string;
  amount: number;
  date: string;
  notes?: string;
};

export type WeightEntry = {
  id: string;
  cycle: string;
  date: string;
  birds: number;
  totalKg: number;
};

export type Reminder = {
  id: string;
  kind: string;
  text: string;
  date: string;
  author: string;
  done: boolean;
};

export type Account = {
  id: string;
  name: string;
  email: string;
  role: string;
  active: boolean;
};

export const store = {
  cycles: [
    { id: 'c1', name: 'manfaz_db', type: 'تسمين', start: '2026-11-01', birds: 200, chickPrice: 2510, active: true, notes: '' },
    { id: 'c2', name: 'عنبر 2', type: 'تسمين', start: '2026-10-12', birds: 150, chickPrice: 1900, active: true, notes: '' },
    { id: 'c3', name: 'عنبر 3', type: 'بياض', start: '2026-09-20', birds: 120, chickPrice: 1450, active: true, notes: '' },
  ] as Cycle[],
  sales: [
    { id: 's1', cycle: 'manfaz_db', buyer: 'سوق المنصورة', kg: 200, birds: 20, pricePerKg: 1000, method: 'كاش', date: '2026-11-26', notes: '' },
  ] as Sale[],
  cycleExpenses: [
    { id: 'e1', cycle: 'manfaz_db', item: 'علف', qty: 25, unit: 'كجم', total: 1800, method: 'كاش', date: '2026-11-25', notes: '' },
    { id: 'e2', cycle: 'manfaz_db', item: 'أدوية', qty: 2, unit: 'عبوة', total: 710, method: 'كاش', date: '2026-11-20', notes: '' },
  ] as CycleExpense[],
  generalExpenses: [
    { id: 'g1', item: 'كهرباء', amount: 1200, date: '2026-11-20', notes: 'فاتورة الشهر' },
    { id: 'g2', item: 'عمالة', amount: 1700, date: '2026-11-18', notes: '' },
  ] as GeneralExpense[],
  weights: [
    { id: 'w1', cycle: 'manfaz_db', date: '2026-11-05', birds: 20, totalKg: 20 },
    { id: 'w2', cycle: 'manfaz_db', date: '2026-11-12', birds: 20, totalKg: 30 },
    { id: 'w3', cycle: 'manfaz_db', date: '2026-11-19', birds: 20, totalKg: 44 },
    { id: 'w4', cycle: 'manfaz_db', date: '2026-11-25', birds: 20, totalKg: 50 },
  ] as WeightEntry[],
  reminders: [
    { id: 'r1', kind: 'تذكير', text: 'تحصين الجامبورو للدفعة الأولى', date: '2026-11-11', author: 'ahmed', done: true },
    { id: 'r2', kind: 'تنبيه', text: 'مراجعة مخزون العلف قبل نهاية الأسبوع', date: '2026-11-28', author: 'admin', done: false },
  ] as Reminder[],
  accounts: [
    { id: 'a1', name: 'admin', email: 'admin@nakresh.local', role: 'admin', active: true },
    { id: 'a2', name: 'ahmed', email: 'ahmed@nakresh.local', role: 'عامل', active: true },
  ] as Account[],
  sensors: {
    temp: 24.7,
    humidity: 61.7,
    ammonia: null as number | null,
    co2: null as number | null,
    gas: null as number | null,
    status: 'الحال مستقر',
    history: [
      { t: '00', temp: 23.1, hum: 58 },
      { t: '04', temp: 22.4, hum: 60 },
      { t: '08', temp: 24.0, hum: 63 },
      { t: '12', temp: 26.2, hum: 59 },
      { t: '16', temp: 25.4, hum: 57 },
      { t: '20', temp: 24.7, hum: 61 },
    ],
  },
};

export const fmt = (n: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const egp = (n: number) => `ج.م ${fmt(n)}`;

export const today = '2026-11-26';

export const salesTotal = () => store.sales.reduce((s, x) => s + x.kg * x.pricePerKg, 0);
export const cycleExpensesTotal = () => store.cycleExpenses.reduce((s, x) => s + x.total, 0);
export const generalExpensesTotal = () => store.generalExpenses.reduce((s, x) => s + x.amount, 0);
export const birdsTotal = () => store.cycles.reduce((s, c) => s + c.birds, 0);
export const avgWeight = () => {
  const w = store.weights;
  if (!w.length) return 0;
  const last = w[w.length - 1];
  return last.birds ? last.totalKg / last.birds : 0;
};

export const navItems = [
  { label: 'لوحة التحكم', href: '/' },
  { label: 'إدارة الدورات', href: '/cycles' },
  { label: 'متابعة الأوزان', href: '/weights' },
  { label: 'مصاريف الدورات', href: '/cycle-expenses' },
  { label: 'إدارة المبيعات', href: '/sales' },
  { label: 'تقرير نهاية الدورة', href: '/cycle-report' },
  { label: 'فاتورة مبيعات', href: '/invoice' },
  { label: 'المصاريف العامة', href: '/expenses' },
  { label: 'النوتة والتذكيرات', href: '/reminders' },
  { label: 'تعليمات المربي', href: '/guide' },
  { label: 'مساعد المزرعة الذكي', href: '/assistant' },
  { label: 'مركز مراقبة الحساسات', href: '/sensors' },
  { label: 'إدارة الحسابات', href: '/accounts' },
];
