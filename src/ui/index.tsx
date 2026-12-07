import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { navItems } from '../data';
import { C, R, cardShadow } from '../theme';

export function AppBar({ onMenu }: { onMenu: () => void }) {
  return (
    <View style={s.bar}>
      <Pressable onPress={onMenu} hitSlop={12} style={s.menuBtn}>
        <View style={s.menuLine} />
        <View style={s.menuLine} />
        <View style={s.menuLine} />
      </Pressable>
      <View style={s.brand}>
        <Text style={s.brandText}>Farms</Text>
        <View style={s.logo}>
          <View style={s.logoInner} />
        </View>
      </View>
    </View>
  );
}

export function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.overlay} onPress={onClose}>
        <Pressable style={s.panel} onPress={() => {}}>
          <View style={s.panelHead}>
            <Text style={s.panelTitle}>القائمة</Text>
            <Text style={s.panelSub}>كل شاشات المزرعة</Text>
          </View>
          <ScrollView>
            {navItems.map((item) => (
              <Pressable
                key={item.href}
                style={s.navRow}
                onPress={() => {
                  onClose();
                  router.push(item.href as never);
                }}>
                <Text style={s.navText}>{item.label}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function Screen({
  title,
  subtitle,
  children,
  right,
  scroll = true,
}: {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  right?: React.ReactNode;
  scroll?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const body = (
    <View style={s.body}>
      {title ? (
        <View style={s.head}>
          <View style={{ flex: 1 }}>
            <Text style={s.title}>{title}</Text>
            {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
          </View>
          {right}
        </View>
      ) : null}
      {children}
    </View>
  );
  return (
    <View style={s.root}>
      <AppBar onMenu={() => setOpen(true)} />
      {scroll ? (
        <ScrollView contentContainerStyle={s.scrollPad} showsVerticalScrollIndicator={false}>
          {body}
        </ScrollView>
      ) : (
        body
      )}
      <Drawer open={open} onClose={() => setOpen(false)} />
    </View>
  );
}

export function Card({
  children,
  style,
  tint,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  tint?: string;
}) {
  return <View style={[s.card, tint ? { backgroundColor: tint } : null, style]}>{children}</View>;
}

export function Section({
  title,
  subtitle,
  children,
  style,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Card style={style}>
      <View style={s.sectionHead}>
        <Text style={s.sectionTitle}>{title}</Text>
        {subtitle ? <Text style={s.sectionSub}>{subtitle}</Text> : null}
      </View>
      <View style={s.hr} />
      <View style={{ gap: 12 }}>{children}</View>
    </Card>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
  secure,
}: {
  label: string;
  value?: string;
  onChangeText?: (v: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
  secure?: boolean;
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={C.faint}
        keyboardType={keyboardType}
        multiline={multiline}
        secureTextEntry={secure}
        style={[s.input, multiline ? s.inputMulti : null]}
      />
    </View>
  );
}

export function SelectField({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.label}>{label}</Text>
      <Pressable style={[s.input, s.select]} onPress={() => setOpen((o) => !o)}>
        <Text style={s.chev}>⌄</Text>
        <Text style={s.selectText}>{value || options[0]}</Text>
      </Pressable>
      {open ? (
        <View style={s.dropdown}>
          {options.map((o) => (
            <Pressable
              key={o}
              style={s.option}
              onPress={() => {
                onChange(o);
                setOpen(false);
              }}>
              <Text style={[s.optionText, o === value ? { color: C.green, fontWeight: '700' } : null]}>{o}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

export function Btn({
  title,
  onPress,
  variant = 'solid',
  style,
}: {
  title: string;
  onPress?: () => void;
  variant?: 'solid' | 'outline' | 'soft';
  style?: StyleProp<ViewStyle>;
}) {
  const bg = variant === 'solid' ? C.green : variant === 'soft' ? C.greenSoft : C.card;
  const fg = variant === 'solid' ? '#FFFFFF' : C.greenDark;
  return (
    <Pressable onPress={onPress} style={[s.btn, { backgroundColor: bg, borderColor: variant === 'outline' ? C.green : 'transparent' }, style]}>
      <Text style={[s.btnText, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

export function StatTile({
  label,
  value,
  hint,
  tint,
  dot,
}: {
  label: string;
  value: string;
  hint?: string;
  tint?: string;
  dot?: string;
}) {
  return (
    <View style={[s.tile, tint ? { backgroundColor: tint, borderColor: 'transparent' } : null]}>
      <View style={s.tileTop}>
        <Text style={s.tileLabel}>{label}</Text>
        {dot ? <View style={[s.dot, { backgroundColor: dot }]} /> : null}
      </View>
      <Text style={s.tileValue}>{value}</Text>
      {hint ? <Text style={s.tileHint}>{hint}</Text> : null}
    </View>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[s.chip, { backgroundColor: active ? C.greenSoft : C.card, borderColor: active ? C.green : C.line }]}>
      <Text style={[s.chipText, active ? { color: C.greenDark, fontWeight: '700' } : null]}>{label}</Text>
    </Pressable>
  );
}

export function Bars({ values, color = C.green }: { values: number[]; color?: string }) {
  const max = Math.max(...values, 1);
  return (
    <View style={s.bars}>
      {values.map((v, i) => (
        <View key={i} style={s.barCol}>
          <View style={[s.chartBar, { height: Math.max(6, (v / max) * 92), backgroundColor: color }]} />
        </View>
      ))}
    </View>
  );
}

export function Row({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[s.row, style]}>{children}</View>;
}

export function KV({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <View style={s.kv}>
      <Text style={s.kvK}>{k}</Text>
      <Text style={[s.kvV, strong ? { fontWeight: '800', color: C.text } : null]}>{v}</Text>
    </View>
  );
}

export const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 58,
    backgroundColor: C.card,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  menuBtn: { gap: 4, paddingVertical: 4, paddingHorizontal: 2 },
  menuLine: { width: 20, height: 2, borderRadius: 2, backgroundColor: C.text },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandText: { fontSize: 18, fontWeight: '800', color: C.text, letterSpacing: 0.3 },
  logo: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: C.green,
    backgroundColor: C.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoInner: { width: 12, height: 8, borderRadius: 6, backgroundColor: C.green, transform: [{ rotate: '-20deg' }] },
  scrollPad: { padding: 16, paddingBottom: 48 },
  body: { gap: 14 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontSize: 22, fontWeight: '800', color: C.text, textAlign: 'right' },
  subtitle: { fontSize: 12, color: C.muted, textAlign: 'right', marginTop: 2 },
  card: {
    backgroundColor: C.card,
    borderRadius: R.lg,
    borderWidth: 1,
    borderColor: C.line,
    padding: 16,
    ...cardShadow,
  },
  sectionHead: { gap: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: C.text, textAlign: 'right' },
  sectionSub: { fontSize: 11, color: C.muted, textAlign: 'right' },
  hr: { height: 1, backgroundColor: C.line, marginVertical: 12 },
  label: { fontSize: 12, color: C.muted, textAlign: 'right' },
  input: {
    minHeight: 46,
    borderRadius: R.sm,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: '#FBFDFB',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: C.text,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  inputMulti: { minHeight: 80, textAlignVertical: 'top' },
  select: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selectText: { fontSize: 14, color: C.text },
  chev: { fontSize: 14, color: C.muted },
  dropdown: { borderWidth: 1, borderColor: C.line, borderRadius: R.sm, backgroundColor: C.card, overflow: 'hidden' },
  option: { paddingVertical: 10, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: C.line },
  optionText: { fontSize: 14, color: C.text, textAlign: 'right' },
  btn: {
    height: 48,
    borderRadius: R.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { fontSize: 15, fontWeight: '800' },
  tile: {
    flex: 1,
    backgroundColor: C.card,
    borderRadius: R.md,
    borderWidth: 1,
    borderColor: C.line,
    padding: 14,
    gap: 4,
  },
  tileTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tileLabel: { fontSize: 11, color: C.muted, textAlign: 'right', flex: 1 },
  dot: { width: 18, height: 18, borderRadius: 9 },
  tileValue: { fontSize: 19, fontWeight: '800', color: C.text, textAlign: 'right' },
  tileHint: { fontSize: 10, color: C.faint, textAlign: 'right' },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, borderWidth: 1 },
  chipText: { fontSize: 12, color: C.text },
  bars: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, height: 100, paddingTop: 8 },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  chartBar: { width: '70%', borderRadius: 6 },
  row: { flexDirection: 'row', gap: 10 },
  kv: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 3 },
  kvK: { fontSize: 12, color: C.muted },
  kvV: { fontSize: 13, color: C.text, fontWeight: '600' },
  overlay: { flex: 1, backgroundColor: 'rgba(10,30,18,0.35)', flexDirection: 'row' },
  panel: { width: '78%', backgroundColor: C.card, paddingTop: 26, paddingHorizontal: 8 },
  panelHead: { paddingHorizontal: 14, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: C.line },
  panelTitle: { fontSize: 17, fontWeight: '800', color: C.text, textAlign: 'right' },
  panelSub: { fontSize: 11, color: C.muted, textAlign: 'right' },
  navRow: { paddingVertical: 13, paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: C.line },
  navText: { fontSize: 14, color: C.text, textAlign: 'right' },
});
