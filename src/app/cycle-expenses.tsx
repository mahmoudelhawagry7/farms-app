import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { cycleExpensesTotal, egp, store, type CycleExpense } from '../data';
import { C } from '../theme';
import { Btn, Field, Row, Screen, Section, SelectField, StatTile } from '../ui';

export default function CycleExpenses() {
  const names = store.cycles.map((c) => c.name);
  const [cycle, setCycle] = useState(names[0] ?? '');
  const [item, setItem] = useState('علف');
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('كجم');
  const [total, setTotal] = useState('');
  const [method, setMethod] = useState('كاش');
  const [date, setDate] = useState('2026-11-25');
  const [notes, setNotes] = useState('');
  const [rows, setRows] = useState<CycleExpense[]>(store.cycleExpenses);

  const save = () => {
    const e: CycleExpense = {
      id: `e${rows.length + 1}`,
      cycle,
      item,
      qty: Number(qty) || 0,
      unit,
      total: Number(total) || 0,
      method,
      date,
      notes,
    };
    store.cycleExpenses = [e, ...store.cycleExpenses];
    setRows(store.cycleExpenses);
    setQty('');
    setTotal('');
    setNotes('');
  };

  return (
    <Screen
      title="سجل المصاريف"
      subtitle="تتبع مصاريف الدورات ومصروفات التربية"
      right={<StatTile label="إجمالي المصروفات" value={egp(cycleExpensesTotal())} hint="كل الدورات" dot={C.greenSoft} />}>
      <Section title="إضافة مصروف" subtitle="سجل مصروفاً للدورة النشطة">
        <SelectField label="الدورة" options={names} value={cycle} onChange={setCycle} />
        <SelectField label="البند" options={['علف', 'أدوية', 'تحصينات', 'عمالة', 'كهرباء', 'أخرى']} value={item} onChange={setItem} />
        <Row>
          <View style={{ flex: 1 }}>
            <Field label="عدد الشكائر" value={qty} onChangeText={setQty} keyboardType="number-pad" placeholder="عدد الشكائر" />
          </View>
          <View style={{ flex: 1 }}>
            <Field label="الوزن (كجم)" value={unit} onChangeText={setUnit} placeholder="25 كجم" />
          </View>
        </Row>
        <Field label="السعر الإجمالي" value={total} onChangeText={setTotal} keyboardType="number-pad" placeholder="السعر بالجنيه" />
        <SelectField label="الدفع" options={['كاش', 'محفظة', 'آجل']} value={method} onChange={setMethod} />
        <Field label="التاريخ" value={date} onChangeText={setDate} />
        <Field label="ملاحظات" value={notes} onChangeText={setNotes} placeholder="ملاحظات إضافية" multiline />
        <Btn title="إضافة المصروف" onPress={save} />
      </Section>

      <Section title="سجل المصاريف" subtitle="كل المصاريف المسجلة">
        {rows.map((r) => (
          <View key={r.id} style={{ borderBottomWidth: 1, borderBottomColor: C.line, paddingBottom: 8, gap: 2 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 13, fontWeight: '700', color: C.text }}>{r.item}</Text>
              <Text style={{ fontSize: 13, fontWeight: '700', color: C.greenDark }}>{egp(r.total)}</Text>
            </View>
            <Text style={{ fontSize: 11, color: C.muted, textAlign: 'right' }}>
              {r.cycle} · {r.date} · {r.method}
            </Text>
          </View>
        ))}
      </Section>
    </Screen>
  );
}
