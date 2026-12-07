import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { egp, salesTotal, store, type Sale } from '../data';
import { C } from '../theme';
import { Btn, Field, Row, Screen, Section, SelectField, StatTile } from '../ui';

export default function Sales() {
  const names = store.cycles.map((c) => c.name);
  const [cycle, setCycle] = useState(names[0] ?? '');
  const [buyer, setBuyer] = useState('');
  const [kg, setKg] = useState('');
  const [birds, setBirds] = useState('');
  const [price, setPrice] = useState('');
  const [method, setMethod] = useState('كاش');
  const [date, setDate] = useState('2026-11-26');
  const [notes, setNotes] = useState('');
  const [rows, setRows] = useState<Sale[]>(store.sales);

  const total = (Number(kg) || 0) * (Number(price) || 0);

  const save = () => {
    const sale: Sale = {
      id: `s${rows.length + 1}`,
      cycle,
      buyer: buyer || 'مشتري نقدي',
      kg: Number(kg) || 0,
      birds: Number(birds) || 0,
      pricePerKg: Number(price) || 0,
      method,
      date,
      notes,
    };
    store.sales = [sale, ...store.sales];
    setRows(store.sales);
    setBuyer('');
    setKg('');
    setBirds('');
    setPrice('');
    setNotes('');
  };

  return (
    <Screen
      title="المبيعات"
      subtitle="سجل كل عمليات البيع ومتابعة التحصيل"
      right={<StatTile label="إجمالي المبيعات" value={egp(salesTotal())} hint="كل الدورات" dot={C.greenSoft} />}>
      <Section title="تسجيل بيع جديد" subtitle="أدخل بيانات البيع والتحصيل">
        <SelectField label="الدورة النشطة" options={names} value={cycle} onChange={setCycle} />
        <Field label="اسم المشتري" value={buyer} onChangeText={setBuyer} placeholder="اسم المشتري" />
        <Row>
          <View style={{ flex: 1 }}>
            <Field label="الوزن بالكجم" value={kg} onChangeText={setKg} keyboardType="number-pad" placeholder="الوزن بالكجم" />
          </View>
          <View style={{ flex: 1 }}>
            <Field label="عدد الفراخ" value={birds} onChangeText={setBirds} keyboardType="number-pad" placeholder="عدد الفراخ" />
          </View>
        </Row>
        <Field label="سعر الكيلو" value={price} onChangeText={setPrice} keyboardType="number-pad" placeholder="السعر بالجنيه" />
        <View style={{ backgroundColor: C.greenSoft, borderRadius: 10, padding: 12 }}>
          <Text style={{ fontSize: 11, color: C.muted, textAlign: 'right' }}>الإجمالي</Text>
          <Text style={{ fontSize: 18, fontWeight: '800', color: C.greenDark, textAlign: 'right' }}>{egp(total)}</Text>
        </View>
        <SelectField label="طريقة الدفع" options={['كاش', 'محفظة', 'آجل']} value={method} onChange={setMethod} />
        <Field label="تاريخ البيع" value={date} onChangeText={setDate} />
        <Field label="ملاحظات" value={notes} onChangeText={setNotes} placeholder="ملاحظات إضافية" multiline />
        <Btn title="حفظ البيع" onPress={save} />
      </Section>

      <Section title="سجل المبيعات" subtitle="آخر العمليات المسجلة">
        {rows.map((r) => (
          <View key={r.id} style={{ borderBottomWidth: 1, borderBottomColor: C.line, paddingBottom: 8, gap: 2 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 13, fontWeight: '700', color: C.text }}>{r.buyer}</Text>
              <Text style={{ fontSize: 13, fontWeight: '700', color: C.greenDark }}>{egp(r.kg * r.pricePerKg)}</Text>
            </View>
            <Text style={{ fontSize: 11, color: C.muted, textAlign: 'right' }}>
              {r.cycle} · {r.kg} كجم · {r.method} · {r.date}
            </Text>
          </View>
        ))}
      </Section>
    </Screen>
  );
}
