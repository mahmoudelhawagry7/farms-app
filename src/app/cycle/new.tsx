import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { spacing } from '../../theme';
import { Btn, Card, Field, PageHeader, Screen, Select } from '../../ui';

export default function NewCycle() {
  const [name, setName] = useState('');
  const [type, setType] = useState('فراخ');
  const [start, setStart] = useState('2026-11-25');
  const [chicks, setChicks] = useState('');
  const [price, setPrice] = useState('');
  const [notes, setNotes] = useState('');

  return (
    <Screen>
      <PageHeader title="فتح دورة جديدة" subtitle="ابدأ دورة جديدة وسجل بياناتها" />
      <Card style={{ gap: spacing.md }}>
        <Field label="اسم الدورة" placeholder="اسم الدورة" value={name} onChangeText={setName} />
        <Select label="نوع الدورة" value={type} options={['فراخ', 'بط']} onChange={setType} />
        <Field label="تاريخ البدء" placeholder="YYYY-MM-DD" value={start} onChangeText={setStart} />
        <Field label="عدد الفراخ" placeholder="عدد الفراخ" keyboardType="numeric" value={chicks} onChangeText={setChicks} />
        <Field label="سعر شراء الفرخ" placeholder="سعر شراء الفرخ" keyboardType="numeric" value={price} onChangeText={setPrice} />
        <Field label="ملاحظات" placeholder="ملاحظات" multiline value={notes} onChangeText={setNotes} />
        <Btn label="فتح الدورة" onPress={() => router.back()} />
      </Card>
      <View style={{ height: spacing.xl }} />
    </Screen>
  );
}
