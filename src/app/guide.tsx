import React from 'react';
import { Text, View } from 'react-native';

import { C, R } from '../theme';
import { Btn, Card, Chip, Row, Screen, s } from '../ui';

const chips = ['حاسبة الوزن', 'معدل التحويل', 'النافق اليومي', 'التغذية اليومية', 'علامات الخطر'];

export default function Guide() {
  return (
    <Screen>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <View style={g.art}>
          <View style={g.sun} />
          <View style={g.hill1} />
          <View style={g.hill2} />
          <View style={g.chick}>
            <View style={g.chickHead} />
            <View style={g.chickBody} />
            <View style={g.comb} />
          </View>
        </View>
        <View style={{ padding: 16, gap: 10 }}>
          <Text style={s.title}>معلومات تهم مربي الفراخ البيضاء</Text>
          <Text style={s.subtitle}>
            حاسبة وزن استرشادية، متابعة التحصين، وإرشادات تساعدك على التخطيط اليومي ورعاية القطيع.
          </Text>
          <Btn title="إبدأ من أساسيات التربية" />
        </View>
      </Card>

      <Card style={{ backgroundColor: C.amberSoft, borderColor: 'transparent', gap: 4 }}>
        <Text style={{ fontSize: 13, fontWeight: '800', color: C.amber, textAlign: 'right' }}>معلومة مهمة</Text>
        <Text style={{ fontSize: 12, color: '#8A5A12', textAlign: 'right' }}>
          النتائج استرشادية؛ راقب القطيع واستشر الطبيب البيطري، تختلف الأوزان حسب السلالة والظروف.
        </Text>
      </Card>

      <Card style={{ gap: 12 }}>
        <Text style={s.sectionTitle}>أدوات المربي</Text>
        <Row style={{ flexWrap: 'wrap' }}>
          {chips.map((c, i) => (
            <Chip key={c} label={c} active={i === 0} />
          ))}
        </Row>
      </Card>

      <Card style={{ gap: 10 }}>
        <Text style={s.sectionTitle}>أساسيات التربية</Text>
        {[
          'درجة الحرارة المناسبة في الأسبوع الأول 32-34 درجة.',
          'التدفئة المنتظمة وتقليل التيارات الهوائية.',
          'مياه نظيفة ومتاحة باستمرار مع فيتامينات.',
          'متابعة الوزن أسبوعياً لضبط العلف.',
        ].map((t) => (
          <Text key={t} style={{ fontSize: 12, color: C.muted, textAlign: 'right' }}>
            • {t}
          </Text>
        ))}
      </Card>
    </Screen>
  );
}

const g = {
  art: { height: 200, backgroundColor: '#CFEFD9', overflow: 'hidden' as const, alignItems: 'center' as const, justifyContent: 'center' as const },
  sun: { position: 'absolute' as const, top: 24, right: 40, width: 40, height: 40, borderRadius: 20, backgroundColor: '#FDE68A' },
  hill1: { position: 'absolute' as const, bottom: -60, left: -30, width: 260, height: 150, borderRadius: 150, backgroundColor: '#3FA96B' },
  hill2: { position: 'absolute' as const, bottom: -70, right: -40, width: 280, height: 160, borderRadius: 160, backgroundColor: '#2E8B57' },
  chick: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#FFFFFF', alignItems: 'center' as const, justifyContent: 'center' as const },
  chickBody: { width: 44, height: 34, borderRadius: 18, backgroundColor: '#FACC15' },
  chickHead: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#FACC15', marginBottom: -4 },
  comb: { position: 'absolute' as const, top: 20, width: 10, height: 8, borderRadius: 4, backgroundColor: '#EF4444' },
};
