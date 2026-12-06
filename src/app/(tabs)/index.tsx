import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { activeCycle, money, poultryPrices, reminders } from '../../data';
import { colors, radius, shadow, spacing } from '../../theme';
import { AppHeader, Btn, Card, Chip, EmptyState, Ring, Screen, SectionTitle, StatTile, Text } from '../../ui';

const AR_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];
const WEEK = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

function Calendar() {
  const [cursor, setCursor] = useState({ year: 2026, month: 10 });
  const marked = useMemo(() => new Set(reminders.map((r) => r.day)), []);
  const cells = useMemo(() => {
    const first = new Date(cursor.year, cursor.month, 1).getDay();
    const days = new Date(cursor.year, cursor.month + 1, 0).getDate();
    const out: (number | null)[] = Array(first).fill(null);
    for (let d = 1; d <= days; d += 1) out.push(d);
    while (out.length % 7 !== 0) out.push(null);
    return out;
  }, [cursor]);

  const shift = (dir: number) => {
    const m = cursor.month + dir;
    setCursor({ year: cursor.year + (m < 0 ? -1 : m > 11 ? 1 : 0), month: (m + 12) % 12 });
  };

  return (
    <Card>
      <View style={styles.calHeader}>
        <Pressable style={styles.calNav} onPress={() => shift(-1)}>
          <Ionicons name="chevron-forward" size={16} color={colors.text} />
        </Pressable>
        <Text style={styles.calMonth}>
          {AR_MONTHS[cursor.month]} {cursor.year}
        </Text>
        <Pressable style={styles.calNav} onPress={() => shift(1)}>
          <Ionicons name="chevron-back" size={16} color={colors.text} />
        </Pressable>
      </View>
      <View style={styles.calRow}>
        {WEEK.map((d) => (
          <Text key={d} style={styles.calWeekday}>
            {d}
          </Text>
        ))}
      </View>
      <View style={styles.calGrid}>
        {cells.map((d, i) => {
          const isMarked = d !== null && marked.has(d);
          const isSelected = d === 25 && cursor.month === 10;
          return (
            <View key={i} style={styles.calCell}>
              {d ? (
                <View style={[styles.calDay, isSelected && styles.calDaySelected]}>
                  <Text
                    style={[
                      styles.calDayText,
                      isMarked && { color: colors.primary, fontWeight: '800' },
                      isSelected && { color: colors.primary },
                    ]}
                  >
                    {d}
                  </Text>
                  {isMarked ? <Text style={styles.calMark}>{reminders.find((r) => r.day === d)?.title}</Text> : null}
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
    </Card>
  );
}

export default function Home() {
  const c = activeCycle;
  const stats: { label: string; value: string; note: string; tone?: 'danger' | 'primary' }[] = [
    { label: 'الفراخ المتبقية', value: `${c.remaining}`, note: '100% من بداية الدورة' },
    { label: 'تكلفة الدورة', value: money(c.cost), note: 'إجمالي التكاليف الحالية' },
    { label: 'صافي الربح', value: money(c.profit), note: 'بعد خصم جميع التكاليف', tone: 'danger' },
    { label: 'مبيعات الدورة', value: money(c.sales), note: 'إجمالي المبيعات' },
    { label: 'نسبة النفوق', value: `${c.mortality.toFixed(1)}%`, note: 'من إجمالي الفراخ', tone: 'primary' },
    { label: 'متوسط الوزن', value: '—', note: 'لم يتم تسجيل أي وزن بعد' },
    { label: 'استهلاك العلف', value: `${c.feedKg} كجم`, note: 'منذ بداية الدورة' },
    { label: 'عمر الدورة', value: `${c.ageDays}`, note: 'يوم من بداية الدورة' },
  ];

  const fab = (
    <Pressable style={styles.fab}>
      <Ionicons name="chatbubble-ellipses" size={22} color="#FFFFFF" />
    </Pressable>
  );

  return (
    <Screen fab={fab}>
      <AppHeader />

      <Card style={styles.hero}>
        <View style={styles.heroBadge}>
          <Ionicons name="pulse" size={12} color={colors.primary} />
          <Text style={styles.heroBadgeText}>لوحة متابعة المزرعة</Text>
        </View>
        <Text style={styles.heroTitle}>أهلاً بك في مزرعتك</Text>
        <Text style={styles.heroSub}>كل ما تحتاجه لمتابعة مزرعتك في مكان واحد</Text>
        <Btn label="تفاصيل الدورة" small style={{ alignSelf: 'flex-start' }} onPress={() => router.push('/cycles')} />
      </Card>

      <View style={styles.weather}>
        <Text style={styles.weatherLabel}>الطقس المحلي</Text>
        <Text style={styles.weatherTemp}>22°</Text>
      </View>

      <SectionTitle title="الدورة الحالية" subtitle="نظرة سريعة على كل الدورة الحالية" />
      <View style={styles.cycleRow}>
        <Btn label="تفاصيل الدورة" small onPress={() => router.push('/cycles')} />
        <View style={styles.cycleChipRow}>
          <Chip label={c.name} active />
          <View style={styles.dbIcon}>
            <Ionicons name="server-outline" size={14} color={colors.primary} />
          </View>
        </View>
      </View>

      <View style={styles.grid}>
        {stats.map((s, i) => (
          <View key={s.label} style={styles.gridCell}>
            <StatTile label={s.label} value={s.value} note={s.note} tone={s.tone} index={i} />
          </View>
        ))}
      </View>

      <Card>
        <View style={styles.pricesHead}>
          <Pressable style={styles.pricesLink} onPress={() => router.push('/more')}>
            <Ionicons name="arrow-back" size={14} color={colors.primary} />
            <Text style={styles.pricesLinkText}>عرض الأسعار</Text>
          </Pressable>
          <View style={{ gap: 2, flex: 1 }}>
            <Text style={styles.cardTitle}>أسعار الدواجن اليوم</Text>
            <Text style={styles.mutedSmall}>آخر تحديث للأسعار المحلية والمحافظات من الوزارة</Text>
          </View>
        </View>
        <View style={styles.priceList}>
          {poultryPrices.map((p) => (
            <View key={p.kind} style={styles.priceRow}>
              <Text style={styles.priceValue}>{p.price}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.priceKind}>{p.kind}</Text>
                <Text style={styles.mutedSmall}>{p.unit}</Text>
              </View>
            </View>
          ))}
        </View>
      </Card>

      <SectionTitle title="تقويم التذكيرات" subtitle="تابع كل التذكيرات الخاصة بدورتك" />
      <Calendar />

      <SectionTitle title="مؤشر تكلفة الدورة" subtitle="نسبة التكاليف مقارنة بالمبيعات" />
      <Card>
        <Ring percent={0} />
      </Card>

      <SectionTitle title="صافي الربح عبر الدورات" subtitle="مقارنة صافي الربح والخسارة عبر الدورات" />
      <Card>
        <EmptyState icon="trending-up-outline" title="لا توجد بيانات كافية بعد" />
      </Card>

      <SectionTitle title="متابعة الأوزان" subtitle="تابع متوسط وزن الطيور خلال الدورة" />
      <Card>
        <EmptyState icon="scale-outline" title="لا توجد قياسات وزن لفترض تسجيلها بعد" />
        <Btn label="تفاصيل الأوزان" variant="soft" onPress={() => router.push('/weights')} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.hero, borderWidth: 1, borderColor: '#DCEFE4', gap: 6 },
  heroBadge: {
    flexDirection: 'row',
    direction: 'rtl',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  heroBadgeText: { fontSize: 10.5, color: colors.primary, fontWeight: '700' },
  heroTitle: { fontSize: 22, fontWeight: '800', marginTop: 2 },
  heroSub: { fontSize: 12.5, color: colors.muted, lineHeight: 20 },
  weather: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.card,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    flexDirection: 'row',
    direction: 'rtl',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  weatherLabel: { color: '#EAF6F0', fontSize: 13, fontWeight: '600' },
  weatherTemp: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  cycleRow: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', justifyContent: 'space-between' },
  cycleChipRow: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 8 },
  dbIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: { flexDirection: 'row',
    direction: 'rtl', flexWrap: 'wrap', gap: spacing.sm },
  gridCell: { width: '48%', flexGrow: 1 },
  pricesHead: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'flex-start', gap: 10 },
  pricesLink: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 4 },
  pricesLinkText: { fontSize: 12, color: colors.primary, fontWeight: '700' },
  cardTitle: { fontSize: 15.5, fontWeight: '800' },
  mutedSmall: { fontSize: 11, color: colors.muted },
  priceList: { marginTop: spacing.sm, gap: 8 },
  priceRow: {
    flexDirection: 'row',
    direction: 'rtl',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.bg,
    borderRadius: radius.tile,
    padding: 10,
  },
  priceValue: { fontSize: 15, fontWeight: '800', color: colors.primary },
  priceKind: { fontSize: 13, fontWeight: '700' },
  calHeader: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', justifyContent: 'space-between' },
  calNav: {
    width: 30,
    height: 30,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calMonth: { fontSize: 14, fontWeight: '800' },
  calRow: { flexDirection: 'row',
    direction: 'rtl', marginTop: spacing.sm },
  calWeekday: { flex: 1, textAlign: 'center', fontSize: 10.5, color: colors.muted },
  calGrid: { flexDirection: 'row',
    direction: 'rtl', flexWrap: 'wrap', marginTop: 4 },
  calCell: { width: '14.28%', alignItems: 'center', paddingVertical: 3 },
  calDay: {
    width: 36,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  calDaySelected: { borderWidth: 1.5, borderColor: colors.primary },
  calDayText: { fontSize: 12.5 },
  calMark: { fontSize: 7.5, color: colors.amber },
  fab: {
    position: 'absolute',
    bottom: 16,
    left: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
});
