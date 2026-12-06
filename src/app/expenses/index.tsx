import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { activeCycle, expenses, money } from '../../data';
import { colors, radius, spacing } from '../../theme';
import { Btn, Card, Chip, EmptyState, PageHeader, Screen, Select, Text } from '../../ui';

export default function Expenses() {
  const [cycle, setCycle] = useState(activeCycle.name);
  const [includeChicks, setIncludeChicks] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <Screen>
      <PageHeader title="سجل المصاريف" subtitle="كل مصاريف الدورات في مكان واحد" />

      <Btn label="إضافة مصروف" icon="add" onPress={() => router.push('/expenses/new')} />

      <Select label="الدورة" value={cycle} options={[activeCycle.name]} onChange={setCycle} />

      <View style={styles.toolsRow}>
        <Btn label="طباعة الكل" icon="print-outline" variant="outline" small style={{ flex: 1 }} onPress={() => {}} />
        <Btn label="تحديد الكل" variant="outline" small style={{ flex: 1 }} onPress={() => setSelected(expenses.map((e) => e.id))} />
        <Btn label="إلغاء التحديد" variant="outline" small style={{ flex: 1 }} onPress={() => setSelected([])} />
      </View>

      <Pressable style={styles.checkRow} onPress={() => setIncludeChicks((v) => !v)}>
        <View style={[styles.check, includeChicks && styles.checkOn]}>
          {includeChicks ? <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '800' }}>✓</Text> : null}
        </View>
        <Text style={styles.checkLabel}>تضمين سعر الكتاكيت في الطباعة</Text>
      </Pressable>

      {expenses.length === 0 ? (
        <Card>
          <EmptyState icon="receipt-outline" title="لا توجد مصاريف" note="سجل أول مصروف من زر «إضافة مصروف»." />
        </Card>
      ) : (
        expenses.map((e) => {
          const isSelected = selected.includes(e.id);
          return (
            <Pressable key={e.id} onPress={() => toggle(e.id)}>
              <Card style={[styles.card, isSelected && { borderWidth: 1.5, borderColor: colors.primary }]}>
                <View style={styles.cardHead}>
                  <View style={[styles.check, isSelected && styles.checkOn]}>
                    {isSelected ? <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '800' }}>✓</Text> : null}
                  </View>
                  <View style={{ flex: 1, alignItems: 'flex-start' }}>
                    <Text style={styles.cycleName}>{e.cycle}</Text>
                  </View>
                  <Chip label={e.item} active />
                </View>
                <View style={styles.amountBox}>
                  <Text style={styles.amountLabel}>المبلغ</Text>
                  <Text style={styles.amount}>{money(e.amount)}</Text>
                </View>
                <View style={styles.twoCols}>
                  <View style={styles.metaBox}>
                    <Text style={styles.metaLabel}>الدفع</Text>
                    <Text style={styles.metaValue}>{e.payment}</Text>
                  </View>
                  <View style={styles.metaBox}>
                    <Text style={styles.metaLabel}>التاريخ</Text>
                    <Text style={styles.metaValue}>{e.date}</Text>
                  </View>
                </View>
                <View style={styles.actionsRow}>
                  <Btn label="تعديل" icon="create-outline" variant="soft" small style={{ flex: 1 }} onPress={() => router.push('/expenses/new')} />
                  <Btn label="حذف" variant="danger" small style={{ flex: 1 }} onPress={() => {}} />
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
  toolsRow: { flexDirection: 'row',
    direction: 'rtl', gap: 8 },
  checkRow: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 8, backgroundColor: colors.card, borderRadius: radius.tile, padding: 12 },
  check: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  checkOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  checkLabel: { flex: 1, fontSize: 12.5, color: colors.text },
  card: { gap: spacing.sm },
  cardHead: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 10 },
  cycleName: { fontSize: 15, fontWeight: '800' },
  amountBox: { backgroundColor: colors.primarySoft, borderRadius: radius.tile, padding: 12, alignItems: 'flex-start', gap: 2 },
  amountLabel: { fontSize: 11, color: colors.muted },
  amount: { fontSize: 20, fontWeight: '800', color: colors.primary },
  twoCols: { flexDirection: 'row',
    direction: 'rtl', gap: 8 },
  metaBox: { flex: 1, backgroundColor: colors.bg, borderRadius: radius.tile, padding: 10, alignItems: 'flex-start', gap: 2 },
  metaLabel: { fontSize: 11, color: colors.muted },
  metaValue: { fontSize: 13, fontWeight: '800' },
  actionsRow: { flexDirection: 'row',
    direction: 'rtl', gap: 8 },
});
