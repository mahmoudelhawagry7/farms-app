import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { activeCycle, paymentMethods } from '../../data';
import { spacing } from '../../theme';
import { Btn, Card, Field, PageHeader, Screen, Select } from '../../ui';

export default function NewSale() {
  const [cycle, setCycle] = useState(activeCycle.name);
  const [buyer, setBuyer] = useState('');
  const [kg, setKg] = useState('');
  const [pricePerKg, setPricePerKg] = useState('');
  const [count, setCount] = useState('');
  const [payment, setPayment] = useState('كاش');
  const [date, setDate] = useState('2026-11-25');
  const [notes, setNotes] = useState('');

  const total = (Number(kg) || 0) * (Number(pricePerKg) || 0);

  return (
    <Screen>
      <PageHeader title="تسجيل بيع جديد" subtitle="سجل عملية بيع جديدة للدورة" />
      <Card style={{ gap: spacing.md }}>
        <Select label="الدورة" value={cycle} options={[activeCycle.name]} onChange={setCycle} />
        <Field label="اسم المشتري" placeholder="اسم المشتري" value={buyer} onChangeText={setBuyer} />
        <View style={{ flexDirection: 'row',
    direction: 'rtl', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Field label="الوزن (كجم)" keyboardType="numeric" placeholder="الوزن" value={kg} onChangeText={setKg} />
          </View>
          <View style={{ flex: 1 }}>
            <Field label="سعر الكيلو" keyboardType="numeric" placeholder="سعر الكيلو" value={pricePerKg} onChangeText={setPricePerKg} />
          </View>
        </View>
        <Field label="عدد الفراخ" keyboardType="numeric" placeholder="عدد الفراخ" value={count} onChangeText={setCount} />
        <Field label="الإجمالي" value={total ? total.toFixed(2) : ''} editable={false} placeholder="الإجمالي" />
        <Select label="طريقة الدفع" value={payment} options={paymentMethods} onChange={setPayment} />
        <Field label="التاريخ" value={date} onChangeText={setDate} />
        <Field label="ملاحظات" placeholder="ملاحظات" multiline value={notes} onChangeText={setNotes} />
        <Btn label="حفظ البيع" onPress={() => router.back()} />
      </Card>
      <View style={{ height: spacing.xl }} />
    </Screen>
  );
}
