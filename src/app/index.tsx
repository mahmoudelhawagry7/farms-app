import { useRouter } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

import { avgWeight, birdsTotal, cycleExpensesTotal, egp, generalExpensesTotal, salesTotal, store } from '../data';
import { C, R } from '../theme';
import { Bars, Btn, Card, Row, Screen, Section, StatTile, s } from '../ui';

export default function Dashboard() {
  const router = useRouter();
  const active = store.cycles.filter((c) => c.active).length;
  return (
    <Screen>
      <Card style={{ gap: 12 }}>
        <View style={{ gap: 4 }}>
          <Text style={s.title}>أهلاً بك في مزرعتك</Text>
          <Text style={s.subtitle}>كل اللي محتاج تتابعه في مكان واحد</Text>
        </View>
        <Row>
          <Btn title="مساعد المزرعة" onPress={() => router.push('/assistant')} style={{ flex: 1 }} />
          <Btn title="الدورات" variant="outline" onPress={() => router.push('/cycles')} style={{ flex: 1 }} />
        </Row>
      </Card>

      <View style={hero.bar}>
        <Text style={hero.city}>المتفس · القاهرة</Text>
        <Text style={hero.temp}>22°</Text>
        <Text style={hero.desc}>مشمس جزئياً</Text>
      </View>

      <Section title="مؤشرات المزرعة" subtitle="ملخص سريع لأهم الأرقام">
        <Row>
          <StatTile label="إجمالي الطيور" value={String(birdsTotal())} hint="في الدورات النشطة" dot={C.greenSoft} />
          <StatTile label="إجمالي المبيعات" value={egp(salesTotal())} hint="كل الدورات" dot={C.amberSoft} />
        </Row>
        <Row>
          <StatTile label="إجمالي المصروفات" value={egp(generalExpensesTotal() + cycleExpensesTotal())} hint="هذا الشهر" dot={C.blueSoft} />
          <StatTile label="الدورات النشطة" value={String(active)} hint="تحتاج متابعة" />
        </Row>
        <Row>
          <StatTile label="متوسط الوزن" value={`${avgWeight().toFixed(2)} كجم`} hint="آخر 20 فرخة" />
          <StatTile label="معدل البقاء" value="98.5%" hint="منذ بداية الدورة" />
        </Row>
        <Row>
          <StatTile label="استهلاك العلف" value="500 كجم" hint="من القيمة الحالية" />
          <StatTile label="بيضات اليوم" value="15" hint="عناية 7 أيام" />
        </Row>
      </Section>

      <Section title="تطور الأوزان" subtitle="متوسط وزن الفرخة بالكيلو">
        <Bars values={store.weights.map((w) => (w.birds ? w.totalKg / w.birds : 0))} />
        <Btn title="فتح متابعة الأوزان" variant="soft" onPress={() => router.push('/weights')} />
      </Section>

      <Section title="آخر التذكيرات" subtitle="من النوتة والتذكيرات">
        {store.reminders.slice(0, 2).map((r) => (
          <View key={r.id} style={{ gap: 2 }}>
            <Text style={{ fontSize: 13, fontWeight: '700', color: C.text, textAlign: 'right' }}>{r.text}</Text>
            <Text style={{ fontSize: 11, color: C.muted, textAlign: 'right' }}>
              {r.date} · {r.author}
            </Text>
          </View>
        ))}
        <Btn title="كل التذكيرات" variant="soft" onPress={() => router.push('/reminders')} />
      </Section>
    </Screen>
  );
}

const hero = {
  bar: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    backgroundColor: C.hero,
    borderRadius: R.md,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  city: { color: '#DFF5E6', fontSize: 12, fontWeight: '600' as const },
  temp: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' as const },
  desc: { color: '#DFF5E6', fontSize: 11 },
};
