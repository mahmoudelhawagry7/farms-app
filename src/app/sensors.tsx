import React from 'react';
import { Text, View } from 'react-native';

import { store } from '../data';
import { C, R } from '../theme';
import { Bars, Btn, Row, Screen, Section, StatTile } from '../ui';

export default function Sensors() {
  const s0 = store.sensors;
  return (
    <Screen>
      <View style={v.hero}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={v.title}>مراقبة العنبر</Text>
          <Text style={v.sub}>NAFRESH FARM · LIVE MONITORING</Text>
          <Text style={v.sub}>مراقبة حرارة الهواء ورطوبة العنابر</Text>
        </View>
        <View style={{ gap: 8, alignItems: 'flex-end' }}>
          <Text style={v.chip}>{s0.status}</Text>
          <View style={v.dot} />
        </View>
      </View>

      <Row>
        <StatTile label="حرارة العنبر" value={`${s0.temp}°م`} hint="آخر قراءة · منذ 5 دقائق" dot={C.redSoft} />
        <StatTile label="الرطوبة النسبية" value={`${s0.humidity}%`} hint="آخر قراءة · قريبة" dot={C.blueSoft} />
      </Row>
      <Row>
        <StatTile label="الحجان" value="— ADC" hint="بندلز القياس" dot={C.purpleSoft} />
        <StatTile label="الأمونيا" value="— ppm" hint="بندلز القياس" dot={C.greenSoft} />
      </Row>
      <Row>
        <StatTile label="خامس أكسيد" value="لا يوجد" hint="آخر قراءة" dot={C.amberSoft} />
        <StatTile label="الغاز" value="— ADC" hint="بندلز القياس" dot={C.amberSoft} />
      </Row>

      <Section title="اتجاه القراءات" subtitle="الحرارة والرطوبة خلال آخر 24 ساعة">
        <Bars values={s0.history.map((h) => h.temp)} color={C.teal} />
        <Row style={{ justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 11, color: C.muted }}>الحرارة</Text>
          <Text style={{ fontSize: 11, color: C.muted }}>الرطوبة</Text>
        </Row>
      </Section>

      <Section title="ملخص الحساسات" subtitle="حالة الأجهزة المتصلة">
        <Text style={{ fontSize: 12, color: C.muted, textAlign: 'right' }}>
          6 حساسات متصلة · آخر تحديث منذ دقيقة · لا توجد إنذارات نشطة
        </Text>
        <Btn title="تحديث القراءات" variant="soft" />
      </Section>
    </Screen>
  );
}

const v = {
  hero: { backgroundColor: C.hero, borderRadius: R.lg, padding: 16, flexDirection: 'row' as const, alignItems: 'flex-start' as const },
  title: { fontSize: 19, fontWeight: '800' as const, color: '#FFFFFF', textAlign: 'right' as const },
  sub: { fontSize: 11, color: '#CFEEDD', textAlign: 'right' as const },
  chip: { fontSize: 10, color: C.hero, backgroundColor: '#D6F2E1', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#7EE2A8' },
};
