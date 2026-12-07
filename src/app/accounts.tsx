import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { store, type Account } from '../data';
import { C } from '../theme';
import { Btn, Card, Field, Row, Screen, Section, SelectField, s } from '../ui';

export default function Accounts() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [role, setRole] = useState('عامل');
  const [rows, setRows] = useState<Account[]>(store.accounts);

  const save = () => {
    if (!name.trim()) return;
    const a: Account = { id: `a${rows.length + 1}`, name: name.trim(), email: email || `${name}@nakresh.local`, role, active: true };
    store.accounts = [...store.accounts, a];
    setRows(store.accounts);
    setName('');
    setEmail('');
    setPass('');
  };

  const remove = (id: string) => {
    store.accounts = store.accounts.filter((a) => a.id !== id);
    setRows(store.accounts);
  };

  return (
    <Screen>
      <Card style={{ gap: 4 }}>
        <Text style={s.title}>الحسابات والصلاحيات</Text>
        <Text style={s.subtitle}>إدارة المستخدمين وبيانات الوصول للنظام</Text>
      </Card>

      <Card style={{ gap: 8 }}>
        <Row style={{ alignItems: 'center', gap: 12 }}>
          <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: C.greenSoft, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 20 }}>👤</Text>
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ fontSize: 15, fontWeight: '800', color: C.text, textAlign: 'right' }}>admin</Text>
            <Text style={{ fontSize: 11, color: C.muted, textAlign: 'right' }}>admin@nakresh.local · admin</Text>
          </View>
        </Row>
      </Card>

      <Section title="إضافة حساب" subtitle="أدخل بيانات المستخدم الجديد">
        <Field label="الاسم" value={name} onChangeText={setName} placeholder="اسم المستخدم" />
        <Field label="البريد الإلكتروني" value={email} onChangeText={setEmail} placeholder="name@example.com" />
        <Field label="كلمة المرور" value={pass} onChangeText={setPass} placeholder="********" secure />
        <SelectField label="الصلاحية" options={['عامل', 'مشرف', 'admin']} value={role} onChange={setRole} />
        <Btn title="إنشاء الحساب" onPress={save} />
      </Section>

      <Section title="المستخدمون" subtitle="إدارة صلاحيات المستخدمين">
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 6 }}>
          <Text style={{ fontSize: 11, color: C.muted }}>المستخدم</Text>
          <Text style={{ fontSize: 11, color: C.muted }}>الحالة</Text>
          <Text style={{ fontSize: 11, color: C.muted }}>الدور</Text>
        </View>
        {rows.map((a) => (
          <View key={a.id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderTopWidth: 1, borderTopColor: C.line }}>
            <Text style={{ fontSize: 12, color: C.text, flex: 1, textAlign: 'right' }}>{a.name}</Text>
            <Text style={{ fontSize: 10, color: C.greenDark, backgroundColor: C.greenSoft, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 }}>
              {a.active ? 'نشط' : 'موقوف'}
            </Text>
            <Text style={{ fontSize: 11, color: C.muted, width: 70, textAlign: 'center' }}>{a.role}</Text>
            <Btn title="حذف" variant="outline" style={{ height: 30, paddingHorizontal: 10 }} onPress={() => remove(a.id)} />
          </View>
        ))}
      </Section>
    </Screen>
  );
}
