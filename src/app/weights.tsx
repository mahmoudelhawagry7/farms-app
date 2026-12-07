import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { store } from '../data';
import { C } from '../theme';
import { Bars, Btn, Field, Row, Screen, Section, SelectField, StatTile } from '../ui';

export default function Weights() {
  const names = store.cycles.map((c) => c.name);
  const [cycle, setCycle] = useState(names[0] ?? '');
  const [date, setDate] = useState('2026-11-25');
  const [birds, setBirds] = useState('20');
  const [total, setTotal] = useState('50');
  const [saved, setSaved] = useState(false);
  const current = store.cycles.find((c) => c.name === cycle);

  const save = () => {
    store.weights = [
      ...store.weights,
      { id: `w${store.weights.length + 1}`, cycle, date, birds: Number(birds) || 0, totalKg: Number(total) || 0 },
    ];
    setSaved(true);
  };

  return (
    <Screen
      title="متابعة الأوزان"
      subtitle="تسجيل ومتابعة متوسط وزن الطيور في الدورة"
      right={<Btn title="تفاصيل الدورة" variant="soft" style={{ height: 36, paddingHorizontal: 12 }} />}>
      <Section title="الدورة" subtitle="اختر الدورة لبدء المتابعة">
        <SelectField label="الدورة" options={names} value={cycle} onChange={setCycle} />
      </Section>

      <Row>
        <StatTile label="اسم الدورة" value={current?.name ?? '—'} hint="الدورة الحالية" dot={C.greenSoft} />
        <StatTile label="عدد الفراخ" value={String(current?.birds ?? 0)} hint="طيور الدورة" dot={C.blueSoft} />
      </Row>
      <Row>
        <StatTile label="تاريخ بداية الدورة" value={current?.start ?? '—'} hint="بداية التربية" dot={C.amberSoft} />
        <StatTile
          label="متوسط الوزن"
          value={`${(Number(total) / (Number(birds) || 1)).toFixed(2)} كجم`}
          hint="آخر قياس"
        />
      </Row>

      <Section title="تسجيل قياس جديد" subtitle="أدخل بيانات القياس لتحسب المتوسطات تلقائياً">
        <Row>
          <View style={{ flex: 1 }}>
            <Field label="تاريخ القياس" value={date} onChangeText={setDate} />
          </View>
          <View style={{ flex: 1 }}>
            <Field label="عدد الفراخ" value={birds} onChangeText={setBirds} keyboardType="number-pad" placeholder="20" />
          </View>
        </Row>
        <Field label="إجمالي وزن الفراخ (كجم)" value={total} onChangeText={setTotal} keyboardType="number-pad" placeholder="35.000" />
        <Btn title="حفظ القياس" onPress={save} />
        {saved ? <Text style={{ fontSize: 12, color: C.greenDark, textAlign: 'right' }}>تم حفظ القياس</Text> : null}
      </Section>

      <Section title="تطور متوسط الوزن" subtitle="كجم لكل فرخة">
        <Bars values={store.weights.map((w) => (w.birds ? w.totalKg / w.birds : 0))} color={C.teal} />
      </Section>

      <Section title="سجل القياسات" subtitle="آخر القياسات المسجلة">
        {store.weights.map((w) => (
          <View key={w.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 }}>
            <Text style={{ fontSize: 12, color: C.muted }}>{w.date}</Text>
            <Text style={{ fontSize: 13, color: C.text, fontWeight: '600' }}>
              {(w.birds ? w.totalKg / w.birds : 0).toFixed(2)} كجم · {w.birds} فرخة
            </Text>
          </View>
        ))}
      </Section>
    </Screen>
  );
}
