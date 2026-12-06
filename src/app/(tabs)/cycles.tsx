import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { activeCycle, cycles, money } from '../../data';
import { colors, radius, spacing } from '../../theme';
import { Btn, Card, Chip, KeyValue, PageHeader, Screen, Select, Text } from '../../ui';

export default function Cycles() {
  const [cycleId, setCycleId] = useState(activeCycle.name);
  const [format, setFormat] = useState<'JSON' | 'PDF'>('JSON');
  const c = cycles.find((x) => x.name === cycleId) ?? activeCycle;
  const perChick = c.cost / Math.max(c.chicks, 1);

  return (
    <Screen>
      <PageHeader title="الدورات" subtitle="إدارة كل دورات المزرعة" />

      <Btn label="دورة جديدة" icon="add" onPress={() => router.push('/cycle/new')} />

      <Card style={{ gap: spacing.sm }}>
        <Select label="اختر الدورة" value={cycleId} options={cycles.map((x) => x.name)} onChange={setCycleId} />
        <View style={styles.segment}>
          {(['JSON', 'PDF'] as const).map((f) => (
            <Pressable
              key={f}
              onPress={() => setFormat(f)}
              style={[styles.segmentItem, format === f && styles.segmentActive]}
            >
              <Text style={[styles.segmentText, format === f && { color: '#FFFFFF' }]}>{f}</Text>
            </Pressable>
          ))}
        </View>
      </Card>

      <Card style={{ gap: spacing.md }}>
        <View style={styles.cardHead}>
          <View style={{ flex: 1, alignItems: 'flex-start', gap: 2 }}>
            <Text style={styles.cycleName}>{c.name}</Text>
            <Text style={styles.muted}>
              {c.chicks} فرخة · {c.startDate}
            </Text>
          </View>
          <Chip label="نشطة" active />
        </View>

        <View style={styles.miniGrid}>
          <View style={[styles.mini, { backgroundColor: '#FDECEC' }]}>
            <KeyValue label="النافق" value={`${c.mortality}`} tone="danger" />
          </View>
          <View style={[styles.mini, { backgroundColor: '#E9F5EF' }]}>
            <KeyValue label="المتبقي" value={`${c.remaining}`} tone="primary" />
          </View>
          <View style={[styles.mini, { backgroundColor: colors.amberSoft }]}>
            <KeyValue label="نسبة النفوق" value={`${c.mortality.toFixed(1)}%`} />
          </View>
          <View style={[styles.mini, { backgroundColor: '#E9F5EF' }]}>
            <KeyValue label="المبيعات" value={money(c.sales)} />
          </View>
          <View style={[styles.mini, { backgroundColor: '#F3F0FB' }]}>
            <KeyValue label="التكلفة الحالية" value={money(c.cost)} />
          </View>
          <View style={[styles.mini, { backgroundColor: '#FDECEC' }]}>
            <KeyValue label="صافي الخسارة" value={money(c.profit)} tone="danger" />
          </View>
        </View>

        <View style={styles.perChick}>
          <Text style={styles.perChickValue}>{money(perChick)}</Text>
          <Text style={styles.muted}>تكلفة الفرخة الواحدة</Text>
        </View>

        <View style={{ gap: 8 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.muted}>سعر شراء الفرخ</Text>
            <Text style={styles.strong}>{money(c.chickPrice)}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.muted}>إجمالي الشراء</Text>
            <Text style={styles.strong}>{money(c.chickPrice * c.chicks)}</Text>
          </View>
        </View>
      </Card>

      <Card style={{ gap: spacing.sm }}>
        <View style={styles.cardHead}>
          <View style={styles.mortalityIcon}>
            <Ionicons name="alert-circle-outline" size={18} color={colors.danger} />
          </View>
          <View style={{ flex: 1, alignItems: 'flex-start', gap: 2 }}>
            <Text style={styles.cardTitle}>تسجيل النفوق</Text>
            <Text style={styles.muted}>سجل حالة النفوق في كل يوم</Text>
          </View>
        </View>
        <View style={styles.twoCols}>
          <View style={{ flex: 1 }}>
            <Text style={styles.fieldLabel}>التاريخ</Text>
            <View style={styles.readonly}><Text>11/25/2026</Text></View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.fieldLabel}>عدد النافق</Text>
            <View style={styles.readonly}><Text>0</Text></View>
          </View>
        </View>
        <Btn label="تسجيل النفوق" onPress={() => {}} />
        <View style={styles.actionsRow}>
          <Btn label="حذف" variant="danger" small style={{ flex: 1 }} onPress={() => {}} />
          <Btn label="إلغاء" variant="amber" small style={{ flex: 1 }} onPress={() => {}} />
          <Btn label="تعديل" small style={{ flex: 1 }} onPress={() => {}} />
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  segment: {
    flexDirection: 'row',
    direction: 'rtl',
    backgroundColor: colors.bg,
    borderRadius: radius.pill,
    padding: 4,
    gap: 4,
  },
  segmentItem: { flex: 1, paddingVertical: 9, borderRadius: radius.pill, alignItems: 'center' },
  segmentActive: { backgroundColor: colors.primary },
  segmentText: { fontSize: 13, fontWeight: '700', color: colors.muted },
  cardHead: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 10 },
  cycleName: { fontSize: 16, fontWeight: '800' },
  muted: { fontSize: 11.5, color: colors.muted },
  strong: { fontSize: 13, fontWeight: '800' },
  cardTitle: { fontSize: 15, fontWeight: '800' },
  miniGrid: { flexDirection: 'row',
    direction: 'rtl', flexWrap: 'wrap', gap: 8 },
  mini: { width: '31%', flexGrow: 1, borderRadius: radius.tile, padding: 10 },
  perChick: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.tile,
    padding: 12,
    flexDirection: 'row',
    direction: 'rtl',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  perChickValue: { fontSize: 15, fontWeight: '800', color: colors.primary },
  rowBetween: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', justifyContent: 'space-between' },
  mortalityIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  twoCols: { flexDirection: 'row',
    direction: 'rtl', gap: 10 },
  fieldLabel: { fontSize: 12, color: colors.text, fontWeight: '600', marginBottom: 6 },
  readonly: {
    minHeight: 44,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  actionsRow: { flexDirection: 'row',
    direction: 'rtl', gap: 8 },
});
