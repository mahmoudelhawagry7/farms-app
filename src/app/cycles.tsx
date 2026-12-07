import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { store, type Cycle } from '../data';
import { C } from '../theme';
import { Btn, Card, Field, KV, Row, Screen, Section, SelectField, s } from '../ui';

export default function Cycles() {
  const [name, setName] = useState('');
  const [type, setType] = useState('تسمين');
  const [start, setStart] = useState('2026-11-26');
  const [birds, setBirds] = useState('');
  const [price, setPrice] = useState('');
  const [notes, setNotes] = useState('');
  const [list, setList] = useState<Cycle[]>(store.cycles);

  const save = () => {
    if (!name.trim()) return;
    const c: Cycle = {
      id: `c${list.length + 1}`,
      name: name.trim(),
      type,
      start,
      birds: Number(birds) || 0,
      chickPrice: Number(price) || 0,
      notes,
      active: true,
    };
    store.cycles = [c, ...store.cycles];
    setList(store.cycles);
    setName('');
    setBirds('');
    setPrice('');
    setNotes('');
  };

  return (
    <Screen
      title="الدورات"
      subtitle="إدارة دورات التربية ومتابعة الحالة"
      right={
        <Row>
          <Btn title="Excel" variant="soft" style={{ height: 36, paddingHorizontal: 14 }} />
          <Btn title="PDF" style={{ height: 36, paddingHorizontal: 14 }} />
        </Row>
      }>
      <Section title="فتح دورة جديدة" subtitle="أدخل البيانات الأساسية لبدء دورة تربية">
        <Field label="اسم الدورة" value={name} onChangeText={setName} placeholder="اسم الدورة" />
        <SelectField label="نوع التربية" options={['تسمين', 'بياض', 'أمهات']} value={type} onChange={setType} />
        <Field label="تاريخ البداية" value={start} onChangeText={setStart} placeholder="2026-11-26" />
        <Field label="عدد الطيور" value={birds} onChangeText={setBirds} placeholder="عدد الكتاكيت" keyboardType="number-pad" />
        <Field label="سعر شراء الفرخ" value={price} onChangeText={setPrice} placeholder="السعر بالجنيه" keyboardType="number-pad" />
        <Field label="ملاحظات" value={notes} onChangeText={setNotes} placeholder="ملاحظات إضافية" multiline />
        <Btn title="حفظ الدورة" onPress={save} />
      </Section>

      <Section title="الدورات الحالية" subtitle="كل بيانات كل دورة وإحصائياتها">
        {list.map((c) => (
          <Card key={c.id} style={{ padding: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 15, fontWeight: '800', color: C.text }}>{c.name}</Text>
              <Text
                style={{
                  fontSize: 10,
                  color: c.active ? C.greenDark : C.muted,
                  backgroundColor: c.active ? C.greenSoft : C.line,
                  paddingHorizontal: 8,
                  paddingVertical: 3,
                  borderRadius: 999,
                }}>
                {c.active ? 'نشطة' : 'مغلقة'}
              </Text>
            </View>
            <View style={{ marginTop: 8, gap: 2 }}>
              <KV k="نوع التربية" v={c.type} />
              <KV k="تاريخ البداية" v={c.start} />
              <KV k="عدد الطيور" v={String(c.birds)} />
              <KV k="سعر شراء الفرخ" v={`${c.chickPrice} ج.م`} />
            </View>
          </Card>
        ))}
        <Text style={s.subtitle}>إجمالي الدورات: {list.length}</Text>
      </Section>
    </Screen>
  );
}
