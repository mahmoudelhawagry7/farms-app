import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { activeCycle, money, sales } from '../../data';
import { colors, radius, spacing } from '../../theme';
import { Btn, Card, Chip, EmptyState, PageHeader, Screen, Select, Text } from '../../ui';

export default function Sales() {
  const [cycle, setCycle] = useState(activeCycle.name);
  const [selected, setSelected] = useState<string[]>([]);
  const total = sales.reduce((s, x) => s + x.price, 0);

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <Screen>
      <PageHeader title="المبيعات" subtitle="سجل كل المبيعات ومتابعة التحصيل" />

      <Card style={styles.totalCard}>
        <View style={{ gap: 2, alignItems: 'flex-start' }}>
          <Text style={styles.totalLabel}>إجمالي</Text>
          <Text style={styles.totalValue}>{money(total)}</Text>
        </View>
        <Btn label="بيع جديد" icon="add" small onPress={() => router.push('/sales/new')} />
      </Card>

      <Select label="الدورة" value={cycle} options={[activeCycle.name]} onChange={setCycle} />

      <View style={styles.toolsRow}>
        <Btn label="طباعة الكل" icon="print-outline" variant="outline" small style={{ flex: 1 }} onPress={() => {}} />
        <Btn label="تحديد الكل" variant="outline" small style={{ flex: 1 }} onPress={() => setSelected(sales.map((s) => s.id))} />
        <Btn label="إلغاء التحديد" variant="outline" small style={{ flex: 1 }} onPress={() => setSelected([])} />
      </View>

      {sales.length === 0 ? (
        <Card>
          <EmptyState icon="bag-handle-outline" title="لا توجد مبيعات بعد" note="سجل أول عملية بيع من زر «بيع جديد»." />
        </Card>
      ) : (
        sales.map((s) => {
          const isSelected = selected.includes(s.id);
          return (
            <Pressable key={s.id} onPress={() => toggle(s.id)}>
              <Card style={[styles.saleCard, isSelected && { borderColor: colors.primary, borderWidth: 1.5 }]}>
                <View style={styles.saleHead}>
                  <View style={[styles.check, isSelected && styles.checkOn]}>
                    {isSelected ? <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '800' }}>✓</Text> : null}
                  </View>
                  <View style={{ flex: 1, alignItems: 'flex-start', gap: 2 }}>
                    <Text style={styles.buyer}>{s.buyer}</Text>
                    <Text style={styles.muted}>
                      {s.cycle} · {s.date}
                    </Text>
                  </View>
                  {!s.collected ? <Chip label="غير محصل" /> : <Chip label="محصل" active />}
                </View>
                <View style={styles.saleStats}>
                  <View style={styles.saleStat}>
                    <Text style={styles.muted}>الوزن</Text>
                    <Text style={styles.saleStatValue}>{s.kg} كجم</Text>
                  </View>
                  <View style={styles.saleStat}>
                    <Text style={styles.muted}>الإجمالي</Text>
                    <Text style={[styles.saleStatValue, { color: colors.primary }]}>{money(s.price)}</Text>
                  </View>
                </View>
              </Card>
            </Pressable>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  totalCard: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', justifyContent: 'space-between' },
  totalLabel: { fontSize: 11.5, color: colors.muted },
  totalValue: { fontSize: 18, fontWeight: '800' },
  toolsRow: { flexDirection: 'row',
    direction: 'rtl', gap: 8 },
  saleCard: { gap: spacing.sm },
  saleHead: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 10 },
  check: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  buyer: { fontSize: 15, fontWeight: '800' },
  muted: { fontSize: 11.5, color: colors.muted },
  saleStats: { flexDirection: 'row',
    direction: 'rtl', gap: 8 },
  saleStat: {
    flex: 1,
    backgroundColor: colors.bg,
    borderRadius: radius.tile,
    padding: 10,
    alignItems: 'flex-start',
    gap: 2,
  },
  saleStatValue: { fontSize: 14, fontWeight: '800' },
});
