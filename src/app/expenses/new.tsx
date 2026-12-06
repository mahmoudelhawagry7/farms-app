import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { activeCycle, expenseItems, paymentMethods } from '../../data';
import { spacing } from '../../theme';
import { Btn, Card, Field, PageHeader, Screen, Select, Text } from '../../ui';

export default function NewExpense() {
  const [cycle, setCycle] = useState(activeCycle.name);
  const [item, setItem] = useState('علف');
  const [qty, setQty] = useState('25 كجم');
  const [amount, setAmount] = useState('');
  const [payment, setPayment] = useState('كاش');
  const [date, setDate] = useState('2026-11-25');
  const [notes, setNotes] = useState('');

  return (
    <Screen>
      <PageHeader title="إضافة مصروف" subtitle="متاح فقط للدورات النشطة." />
      <Card style={{ gap: spacing.md }}>
        <Select label="الدورة" value={cycle} options={[activeCycle.name]} onChange={setCycle} />
        <Select label="البند" value={item} options={expenseItems} onChange={setItem} />
        <View style={{ flexDirection: 'row',
    direction: 'rtl', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Field label="الوزن" value={qty} onChangeText={setQty} />
          </View>
          <View style={{ flex: 1 }}>
            <Field label="الشيكارات" placeholder="الشيكارات" />
          </View>
        </View>
        <Field label="السعر الإجمالي" placeholder="السعر الإجمالي" keyboardType="numeric" value={amount} onChangeText={setAmount} />
        <Select label="الدفع" value={payment} options={paymentMethods} onChange={setPayment} />
        <Field label="التاريخ" value={date} onChangeText={setDate} />
        <Field label="ملاحظات" placeholder="ملاحظات" multiline value={notes} onChangeText={setNotes} />
        <Btn label="إضافة المصروف" onPress={() => router.back()} />
        <Text style={{ textAlign: 'center', fontSize: 11, color: '#6B7771' }}>سيتم خصم المبلغ من تكلفة الدورة</Text>
      </Card>
      <View style={{ height: spacing.xl }} />
    </Screen>
  );
}
