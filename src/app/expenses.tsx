import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { egp, generalExpensesTotal, store, type GeneralExpense } from '../data';
import { C } from '../theme';
import { Btn, Field, Row, Screen, Section, SelectField, StatTile } from '../ui';

export default function Expenses() {
  const [item, setItem] = useState('كهرباء');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('2026-11-25');
  const [notes, setNotes] = useState('');
  const [rows, setRows] = useState<GeneralExpense[]>(store.generalExpenses);
  const [selected, setSelected] = useState<string[]>([]);

  const save = () => {
    const e: GeneralExpense = { id: `g${rows.length + 1}`, item, amount: Number(amount) || 0, date, notes };
    store.generalExpenses = [e, ...store.generalExpenses];
    setRows(store.generalExpenses);
    setAmount('');
    setNotes('');
  };

  return (
    <Screen
      title="المصاريف العامة"
      subtitle="كهرباء، عمالة، صيانة وإيجارات"
      right={<StatTile label="إجمالي المصروفات" value={egp(generalExpensesTotal())} hint="كل البنود" dot={C.greenSoft} />}>
      <Section title="إضافة مصروف" subtitle="سجل المصروفات العامة للمزرعة">
        <SelectField label="البند" options={['كهرباء', 'عمالة', 'صيانة', 'إيجار', 'أخرى']} value={item} onChange={setItem} />
        <Field label="المبلغ" value={amount} onChangeText={setAmount} keyboardType="number-pad" placeholder="المبلغ بالجنيه" />
        <Field label="تاريخ المصروف" value={date} onChangeText={setDate} />
        <Field label="البيان" value={notes} onChangeText={setNotes} placeholder="وصف المصروف أو ملاحظات" multiline />
        <Btn title="حفظ المصروف" onPress={save} />
      </Section>

      <Section title="سجل المصاريف" subtitle="كل المصروفات العامة">
        <Row>
          <Btn title="تحديد الكل" variant="soft" style={{ flex: 1, height: 40 }} onPress={() => setSelected(rows.map((r) => r.id))} />
          <Btn title="إلغاء التحديد" variant="outline" style={{ flex: 1, height: 40 }} onPress={() => setSelected([])} />
          <Btn title="طباعة الكل" variant="outline" style={{ flex: 1, height: 40 }} />
        </Row>
        {rows.map((r) => {
          const on = selected.includes(r.id);
          return (
            <View
              key={r.id}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: 8,
                paddingHorizontal: 10,
                borderRadius: 10,
                backgroundColor: on ? C.greenSoft : 'transparent',
              }}>
              <View style={{ gap: 2, flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: C.text, textAlign: 'right' }}>{r.item}</Text>
                <Text style={{ fontSize: 11, color: C.muted, textAlign: 'right' }}>
                  {r.date} {r.notes ? `· ${r.notes}` : ''}
                </Text>
              </View>
              <Text style={{ fontSize: 13, fontWeight: '800', color: C.greenDark }}>{egp(r.amount)}</Text>
            </View>
          );
        })}
      </Section>
    </Screen>
  );
}
