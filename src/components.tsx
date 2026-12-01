import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { Text } from './AppText';
import { Feather } from '@expo/vector-icons';
import { colors, radius } from './theme';

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.card, style]}>{children}</View>;
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={{ gap: 4 }}>
      <Text style={s.sectionTitle}>{title}</Text>
      {subtitle ? <Text style={s.sub}>{subtitle}</Text> : null}
    </View>
  );
}

export function PrimaryButton({ label, onPress }: { label: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.btn, pressed && { opacity: 0.85 }]}>
      <Text style={s.btnText}>{label}</Text>
    </Pressable>
  );
}

export function StatCard(props: {
  label: string;
  value: string;
  unit?: string;
  note: string;
  blob: string;
  valueColor?: string;
}) {
  return (
    <View style={[s.card, s.stat]}>
      <View style={[s.blob, { backgroundColor: props.blob }]} />
      <Text style={s.statLabel}>{props.label}</Text>
      <View style={s.statValueRow}>
        <Text style={[s.statValue, { color: props.valueColor ?? colors.primary }]}>{props.value}</Text>
        {props.unit ? <Text style={s.unit}>{props.unit}</Text> : null}
      </View>
      <Text style={s.statNote}>{props.note}</Text>
    </View>
  );
}

export function EmptyBox({ text }: { text: string }) {
  return (
    <View style={s.empty}>
      <Text style={s.emptyText}>{text}</Text>
    </View>
  );
}

export function TabBar() {
  const tabs: { key: string; label: string; icon: keyof typeof Feather.glyphMap }[] = [
    { key: 'home', label: 'الرئيسية', icon: 'home' },
    { key: 'cycles', label: 'الدورات', icon: 'refresh-cw' },
    { key: 'sales', label: 'المبيعات', icon: 'shopping-bag' },
    { key: 'weights', label: 'الأوزان', icon: 'bar-chart-2' },
    { key: 'more', label: 'المزيد', icon: 'more-horizontal' },
  ];
  const [active, setActive] = React.useState('home');
  return (
    <View style={s.tabbar}>
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <Pressable key={t.key} style={s.tab} onPress={() => setActive(t.key)}>
            <View style={[s.tabIcon, on && { backgroundColor: colors.primarySoft }]}>
              <Feather name={t.icon} size={20} color={on ? colors.primary : colors.muted} />
            </View>
            <Text style={[s.tabLabel, on && { color: colors.primary, fontWeight: '700' }]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: colors.text, textAlign: 'right' },
  sub: { fontSize: 13, color: colors.muted, textAlign: 'right' },
  btn: { backgroundColor: colors.primary, borderRadius: 12, paddingHorizontal: 20, paddingVertical: 11, alignSelf: 'flex-start' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  stat: { flex: 1, overflow: 'hidden', minHeight: 118, gap: 6, padding: 16 },
  blob: { position: 'absolute', end: -14, bottom: -14, width: 56, height: 56, borderRadius: 28 },
  statLabel: { fontSize: 13, color: colors.muted, textAlign: 'right' },
  statValueRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  statValue: { fontSize: 24, fontWeight: '800' },
  unit: { fontSize: 11, color: colors.muted },
  statNote: { fontSize: 11, color: colors.muted, textAlign: 'right' },
  empty: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: 16,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: { color: colors.muted, fontSize: 13 },
  tabbar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
    paddingBottom: 14,
  },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
  tabIcon: { width: 52, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 11, color: colors.muted },
});
