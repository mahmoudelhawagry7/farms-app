import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { egp, store } from '../data';
import { C, R } from '../theme';
import { Btn, Card, Row, Screen, Section } from '../ui';

export default function Invoice() {
  const router = useRouter();
  const sale = store.sales[0];
  const total = sale.kg * sale.pricePerKg;
  return (
    <Screen
      title="فاتورة مبيعات"
      subtitle="عرض وطباعة فاتورة البيع"
      right={
        <Row>
          <Btn title="PDF" style={{ height: 36, paddingHorizontal: 14 }} />
          <Btn title="رجوع" variant="outline" style={{ height: 36, paddingHorizontal: 14 }} onPress={() => router.back()} />
        </Row>
      }>
      <View style={inv.hero}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={inv.heroTitle}>فاتورة مبيعات</Text>
            <Text style={inv.heroLine}>رقم الفاتورة INV-2026-1126-1709</Text>
            <Text style={inv.heroLine}>تاريخ الإصدار {sale.date}</Text>
            <Text style={inv.heroLine}>العميل {sale.buyer}</Text>
          </View>
          <View style={{ alignItems: 'flex-end', gap: 2 }}>
            <Text style={inv.brand}>Farm</Text>
            <Text style={inv.heroLine}>Farms · إدارة المزرعة</Text>
          </View>
        </Row>
        <Text style={inv.kashf}>كشف عمليات البيع</Text>
      </View>

      <Row>
        <View style={inv.stat}>
          <Text style={inv.statLabel}>عدد البنود</Text>
          <Text style={inv.statValue}>{store.sales.length}</Text>
        </View>
        <View style={inv.stat}>
          <Text style={inv.statLabel}>التاريخ</Text>
          <Text style={inv.statValue}>{sale.date}</Text>
        </View>
        <View style={inv.stat}>
          <Text style={inv.statLabel}>الإجمالي</Text>
          <Text style={inv.statValue}>{egp(total)}</Text>
        </View>
      </Row>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <View style={inv.tableHead}>
          <Text style={inv.th}>المبلغ</Text>
          <Text style={inv.th}>الدفع</Text>
          <Text style={inv.th}>التاريخ</Text>
          <Text style={inv.th}>البند</Text>
        </View>
        <View style={{ padding: 12, gap: 4 }}>
          <Text style={{ fontSize: 13, fontWeight: '800', color: C.text, textAlign: 'right' }}>
            بيع {sale.kg} كجم · {sale.birds} فرخة
          </Text>
          <Text style={{ fontSize: 11, color: C.muted, textAlign: 'right' }}>
            {sale.cycle} · {sale.buyer} · {sale.date}
          </Text>
          <Row style={{ justifyContent: 'space-between', marginTop: 6 }}>
            <Text style={{ fontSize: 13, fontWeight: '700', color: C.greenDark }}>{egp(total)}</Text>
            <Text style={inv.tag}>{sale.method}</Text>
          </Row>
        </View>
      </Card>

      <View style={inv.totalBar}>
        <Text style={inv.totalLabel}>إجمالي المبيعات</Text>
        <Text style={inv.totalValue}>{egp(total)}</Text>
      </View>

      <Section title="ملاحظات" subtitle="بيانات إضافية عن الفاتورة">
        <Text style={{ fontSize: 12, color: C.muted, textAlign: 'right' }}>• تم إصدار الفاتورة بواسطة Farms</Text>
        <Text style={{ fontSize: 12, color: C.muted, textAlign: 'right' }}>• يرجى مراجعة تفاصيل البيع قبل الاعتماد</Text>
        <Text style={{ fontSize: 12, color: C.muted, textAlign: 'right' }}>• شكراً للتعامل معنا</Text>
      </Section>
    </Screen>
  );
}

const inv = StyleSheet.create({
  hero: {
    backgroundColor: C.hero,
    borderRadius: R.lg,
    padding: 16,
    gap: 14,
  },
  heroTitle: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', textAlign: 'right' },
  heroLine: { fontSize: 11, color: '#D8F0E1', textAlign: 'right' },
  brand: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  kashf: { fontSize: 16, fontWeight: '800', color: '#FFFFFF', textAlign: 'right' },
  stat: {
    flex: 1,
    backgroundColor: C.blueSoft,
    borderRadius: R.md,
    padding: 12,
    gap: 3,
  },
  statLabel: { fontSize: 10, color: C.muted, textAlign: 'right' },
  statValue: { fontSize: 14, fontWeight: '800', color: C.blue, textAlign: 'right' },
  tableHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: C.blueSoft,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  th: { fontSize: 11, color: C.blue, fontWeight: '700' },
  tag: {
    fontSize: 10,
    color: C.greenDark,
    backgroundColor: C.greenSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  totalBar: {
    backgroundColor: C.blue,
    borderRadius: R.md,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  totalValue: { fontSize: 17, fontWeight: '800', color: '#FFFFFF' },
});
