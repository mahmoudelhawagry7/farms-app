import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ReactNode, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text as RNText,
  TextInput,
  TextInputProps,
  TextProps,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, shadow, spacing } from '../theme';

type IconName = keyof typeof Ionicons.glyphMap;

export function Text({ style, ...rest }: TextProps) {
  return <RNText {...rest} style={[styles.text, style]} />;
}

export function Screen({
  children,
  scroll = true,
  fab,
}: {
  children: ReactNode;
  scroll?: boolean;
  fab?: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const body = <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md }}>{children}</View>;
  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {body}
        </ScrollView>
      ) : (
        body
      )}
      {fab}
    </View>
  );
}

export function AppHeader({ onBell }: { onBell?: () => void }) {
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <View style={styles.logo}>
          <Ionicons name="leaf" size={16} color={colors.primary} />
        </View>
        <Text style={styles.brand}>Farms</Text>
      </View>
      <View style={styles.headerActions}>
        <Pressable style={styles.iconBtn}>
          <Ionicons name="moon-outline" size={18} color={colors.text} />
        </Pressable>
        <Pressable style={styles.iconBtn} onPress={onBell}>
          <Ionicons name="notifications-outline" size={18} color={colors.text} />
        </Pressable>
      </View>
    </View>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.pageHeader}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={styles.pageTitle}>{title}</Text>
        {subtitle ? <Text style={styles.muted}>{subtitle}</Text> : null}
      </View>
      <BackButton />
    </View>
  );
}

export function BackButton() {
  return (
    <Pressable style={styles.backBtn} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
      {/* RTL: the back control sits on the left and points to the right */}
      <Ionicons name="arrow-forward" size={18} color={colors.text} />
    </Pressable>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <View style={styles.sectionTitle}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={styles.sectionHeading}>{title}</Text>
        {subtitle ? <Text style={styles.muted}>{subtitle}</Text> : null}
      </View>
      {action}
    </View>
  );
}

const blobs = [colors.blobMint, colors.blobPeach, colors.blobLilac, colors.blobSky];

export function StatTile({
  label,
  value,
  note,
  tone = 'default',
  index = 0,
}: {
  label: string;
  value: string;
  note?: string;
  tone?: 'default' | 'danger' | 'primary';
  index?: number;
}) {
  const valueColor = tone === 'danger' ? colors.danger : tone === 'primary' ? colors.primary : colors.text;
  return (
    <View style={styles.statTile}>
      <View style={[styles.blob, { backgroundColor: blobs[index % blobs.length] }]} />
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, { color: valueColor }]}>{value}</Text>
      {note ? <Text style={styles.statNote}>{note}</Text> : null}
    </View>
  );
}

export function Btn({
  label,
  onPress,
  variant = 'primary',
  icon,
  small,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'soft' | 'outline' | 'danger' | 'amber';
  icon?: IconName;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const bg =
    variant === 'primary'
      ? colors.primary
      : variant === 'danger'
        ? colors.danger
        : variant === 'amber'
          ? colors.amber
          : variant === 'soft'
            ? colors.primarySoft
            : 'transparent';
  const fg =
    variant === 'primary' || variant === 'danger'
      ? '#FFFFFF'
      : variant === 'amber'
        ? '#FFFFFF'
        : colors.primary;
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.btn,
        small && styles.btnSmall,
        { backgroundColor: bg },
        variant === 'outline' && { borderWidth: 1, borderColor: colors.border },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={small ? 14 : 16} color={fg} /> : null}
      <Text style={[styles.btnLabel, { color: fg }, small && { fontSize: 13 }]}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, active }: { label: string; active?: boolean }) {
  return (
    <View style={[styles.chip, active && { backgroundColor: colors.primarySoft }]}>
      <Text style={[styles.chipLabel, active && { color: colors.primary }]}>{label}</Text>
    </View>
  );
}

export function Field({ label, ...rest }: { label: string } & TextInputProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.muted}
        {...rest}
        style={[styles.input, rest.multiline && styles.inputMultiline, rest.style]}
      />
    </View>
  );
}

export function Select({
  label,
  value,
  options,
  onChange,
  placeholder = 'اختر',
}: {
  label: string;
  value?: string;
  options: string[];
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ gap: 6, zIndex: open ? 10 : 1 }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Pressable style={styles.input} onPress={() => setOpen((o) => !o)}>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={colors.muted} />
        <Text style={[styles.selectValue, !value && { color: colors.muted }]}>{value || placeholder}</Text>
      </Pressable>
      {open ? (
        <View style={styles.dropdown}>
          {options.map((o) => (
            <Pressable
              key={o}
              style={styles.dropdownRow}
              onPress={() => {
                onChange(o);
                setOpen(false);
              }}
            >
              <Text style={{ color: o === value ? colors.primary : colors.text }}>{o}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

export function EmptyState({ icon, title, note }: { icon: IconName; title: string; note?: string }) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}>
        <Ionicons name={icon} size={22} color={colors.primary} />
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      {note ? <Text style={[styles.muted, { textAlign: 'center' }]}>{note}</Text> : null}
    </View>
  );
}

export function Ring({ percent, label }: { percent: number; label?: string }) {
  return (
    <View style={styles.ringWrap}>
      <View style={styles.ring}>
        <Text style={styles.ringValue}>{Math.round(percent)}%</Text>
        {label ? <Text style={styles.ringLabel}>{label}</Text> : null}
      </View>
    </View>
  );
}

export function KeyValue({ label, value, tone }: { label: string; value: string; tone?: 'danger' | 'primary' }) {
  return (
    <View style={{ gap: 2 }}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text
        style={[
          styles.kvValue,
          tone === 'danger' && { color: colors.danger },
          tone === 'primary' && { color: colors.primary },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

export const styles = StyleSheet.create({
  text: { textAlign: 'right', writingDirection: 'rtl', color: colors.text },
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    direction: 'rtl',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  brandRow: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 8 },
  logo: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: { fontSize: 20, fontWeight: '800', letterSpacing: 0.4 },
  headerActions: { flexDirection: 'row',
    direction: 'rtl', gap: 8 },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  pageHeader: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 12, paddingVertical: spacing.sm },
  pageTitle: { fontSize: 22, fontWeight: '800' },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { backgroundColor: colors.card, borderRadius: radius.card, padding: spacing.md, ...shadow },
  sectionTitle: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 10, marginTop: spacing.sm },
  sectionHeading: { fontSize: 17, fontWeight: '800' },
  muted: { fontSize: 12.5, color: colors.muted },
  statTile: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.tile,
    padding: 12,
    gap: 4,
    overflow: 'hidden',
    ...shadow,
  },
  blob: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    bottom: -22,
    left: -14,
    opacity: 0.9,
  },
  statLabel: { fontSize: 12, color: colors.muted },
  statValue: { fontSize: 17, fontWeight: '800' },
  statNote: { fontSize: 10.5, color: colors.muted },
  btn: {
    flexDirection: 'row',
    direction: 'rtl',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: radius.pill,
  },
  btnSmall: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.pill },
  btnLabel: { fontSize: 14, fontWeight: '700' },
  chip: {
    flexDirection: 'row',
    direction: 'rtl',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.bg,
  },
  chipLabel: { fontSize: 12, fontWeight: '700', color: colors.text },
  fieldLabel: { fontSize: 12.5, color: colors.text, fontWeight: '600' },
  input: {
    minHeight: 46,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    flexDirection: 'row',
    direction: 'rtl',
    alignItems: 'center',
    gap: 8,
    color: colors.text,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  inputMultiline: { minHeight: 92, paddingTop: 12, textAlignVertical: 'top' },
  selectValue: { flex: 1, textAlign: 'right', fontSize: 14, color: colors.text },
  dropdown: {
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  dropdownRow: { paddingHorizontal: 12, paddingVertical: 11, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  empty: { alignItems: 'center', gap: 8, paddingVertical: 18 },
  emptyIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { fontSize: 14, fontWeight: '700' },
  ringWrap: { alignItems: 'center', paddingVertical: 6 },
  ring: {
    width: 118,
    height: 118,
    borderRadius: 59,
    borderWidth: 12,
    borderColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringValue: { fontSize: 20, fontWeight: '800' },
  ringLabel: { fontSize: 11, color: colors.muted },
  kvValue: { fontSize: 15, fontWeight: '800' },
});
