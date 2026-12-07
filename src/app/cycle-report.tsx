import React from 'react';
import { Text, View } from 'react-native';

import { cycleExpensesTotal, egp, salesTotal, store } from '../data';
import { C, R } from '../theme';
import { Bars, Card, KV, Row, Screen, Section, StatTile } from '../ui';

export default function CycleReport() {
  const cycle = store.cycles[0];
  const profit = salesTotal() - cycleExpensesTotal();
  const margin = salesTotal() ? (profit / salesTotal()) * 100 : 0;
  return (
    <Screen title="تقرير نهاية الدورة" subtitle="ملخص الأداء المالي والنهائي للدورة">
      <Card style={{ gap: 12 }}>
        <Text style={{ fontSize: 15, fontWeight: '800', color: C.text, textAlign: 'right' }}>الدورة {cycle.name}</Text>
        <Row>
          <StatTile label="البداية" value={cycle.start} hint="تاريخ البداية" dot={C.greenSoft} />
          <StatTile label="النهاية" value="2026-11-26" hint="تاريخ النهاية" dot={C.blueSoft} />
          <StatTile label="المدة" value="26 يوم" hint="أيام التربية" dot={C.amberSoft} />
        </Row>
      </Card>

      <Section title="النتيجة المالية النهائية" subtitle="ملخص الإيرادات والمصروفات">
        <Card style={{ backgroundColor: C.redSoft, borderColor: 'transparent', gap: 6 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: C.red, textAlign: 'right' }}>هامش الربح</Text>
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.red, textAlign: 'right' }}>{margin.toFixed(1)}%</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: C.red, textAlign: 'right' }}>إجمالي المبيعات</Text>
              <Text style={{ fontSize: 16, fontWeight: '800', color: C.red, textAlign: 'right' }}>{egp(salesTotal())}</Text>
            </View>
          </Row>
        </Card>
        <Row>
          <StatTile label="صافي الربح" value={egp(profit)} hint="بعد خصم المصروفات" tint={C.greenSoft} />
          <StatTile label="إجمالي المصروفات" value={egp(cycleExpensesTotal())} hint="مصاريف الدورة" tint={C.blueSoft} />
        </Row>
        <Card style={{ backgroundColor: C.amberSoft, borderColor: 'transparent' }}>
          <Text style={{ fontSize: 11, color: C.amber, textAlign: 'right' }}>إجمالي المشتريات</Text>
          <Text style={{ fontSize: 16, fontWeight: '800', color: C.amber, textAlign: 'right' }}>{egp(salesTotal())}</Text>
        </Card>
      </Section>

      <Section title="أداء القطيع" subtitle="أعداد الطيور ومعدل النفوق">
        <Row>
          <StatTile label="الطيور المتبقية" value="0" hint="بعد البيع" tint={C.redSoft} />
          <StatTile label="الطيور النافقة" value="200" hint="خلال الدورة" tint={C.greenSoft} />
        </Row>
        <Row>
          <StatTile label="نسبة النفوق" value="0.0%" hint="من إجمالي الطيور" tint={C.amberSoft} />
          <StatTile label="الدورة النشطة" value="0" hint="تحتاج متابعة" tint={C.greenSoft} />
        </Row>
      </Section>

      <Section title="تطور أوزان القطيع" subtitle="متوسط الوزن خلال الدورة">
        <Bars values={store.weights.map((w) => (w.birds ? w.totalKg / w.birds : 0))} color={C.teal} />
        <Card style={{ padding: 12, backgroundColor: C.bg, borderColor: 'transparent' }}>
          <KV k="آخر قياس" v={store.weights[store.weights.length - 1]?.date ?? '—'} />
          <KV k="متوسط الوزن الحالي" v={`${((store.weights[store.weights.length - 1]?.totalKg ?? 0) / (store.weights[store.weights.length - 1]?.birds || 1)).toFixed(2)} كجم`} strong />
        </Card>
      </Section>
    </Screen>
  );
}
