import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { store, type Reminder } from '../data';
import { C } from '../theme';
import { Btn, Card, Field, Screen, Section, SelectField } from '../ui';

export default function Reminders() {
  const [kind, setKind] = useState('تذكير');
  const [text, setText] = useState('');
  const [date, setDate] = useState('');
  const [rows, setRows] = useState<Reminder[]>(store.reminders);

  const save = () => {
    if (!text.trim()) return;
    const r: Reminder = {
      id: `r${rows.length + 1}`,
      kind,
      text: text.trim(),
      date: date || '2026-11-26',
      author: 'admin',
      done: false,
    };
    store.reminders = [r, ...store.reminders];
    setRows(store.reminders);
    setText('');
    setDate('');
  };

  const toggle = (id: string) => {
    store.reminders = store.reminders.map((r) => (r.id === id ? { ...r, done: !r.done } : r));
    setRows(store.reminders);
  };

  return (
    <Screen title="التنبيهات والتذكيرات" subtitle="النوتة اليومية وملاحظات المزرعة">
      <Section title="إضافة تذكير" subtitle="سجل تذكيراً أو تنبيهاً جديداً">
        <SelectField label="نوع التنبيه" options={['تذكير', 'تنبيه', 'مهمة']} value={kind} onChange={setKind} />
        <Field label="نص التذكير" value={text} onChangeText={setText} placeholder="ما الذي تريد تذكيري به؟" multiline />
        <Field label="موعد التذكير" value={date} onChangeText={setDate} placeholder="mm/dd/yyyy" />
        <Btn title="حفظ" onPress={save} />
      </Section>

      <Section title="التذكيرات المسجلة" subtitle="آخر المواعيد والملاحظات المسجلة">
        {rows.map((r) => (
          <Pressable key={r.id} onPress={() => toggle(r.id)}>
            <Card style={{ padding: 12, gap: 6, backgroundColor: r.done ? C.bg : C.card }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 11, color: C.muted }}>{r.date} · 5:10 م</Text>
                <Text
                  style={{
                    fontSize: 10,
                    color: r.done ? C.greenDark : C.amber,
                    backgroundColor: r.done ? C.greenSoft : C.amberSoft,
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 999,
                  }}>
                  {r.done ? 'تم' : r.kind}
                </Text>
              </View>
              <Text style={{ fontSize: 13, color: C.text, textAlign: 'right', fontWeight: '600' }}>{r.text}</Text>
              <Text style={{ fontSize: 11, color: C.faint, textAlign: 'right' }}>{r.author}</Text>
            </Card>
          </Pressable>
        ))}
      </Section>
    </Screen>
  );
}
