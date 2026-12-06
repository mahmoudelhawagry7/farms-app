import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '../../theme';
import { Card, PageHeader, Screen, Text } from '../../ui';

const items: { label: string; icon: keyof typeof Ionicons.glyphMap; href?: string }[] = [
  { label: 'سجل المصاريف', icon: 'receipt-outline', href: '/expenses' },
  { label: 'متابعة الأوزان', icon: 'scale-outline', href: '/weights' },
  { label: 'الدورات', icon: 'refresh-outline', href: '/cycles' },
  { label: 'المبيعات', icon: 'bag-handle-outline', href: '/sales' },
  { label: 'التقارير', icon: 'document-text-outline' },
  { label: 'مركز مراقبة الحساسات', icon: 'hardware-chip-outline' },
  { label: 'مساعد المزرعة الذكي', icon: 'sparkles-outline' },
  { label: 'الإعدادات', icon: 'settings-outline' },
];

export default function More() {
  return (
    <Screen>
      <PageHeader title="المزيد" subtitle="كل أدوات المزرعة في مكان واحد" />
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {items.map((it, i) => (
          <Pressable
            key={it.label}
            onPress={() => {
              if (it.href) router.push(it.href as never);
            }}
            style={[styles.row, i < items.length - 1 && styles.rowBorder]}
          >
            <Ionicons name="chevron-back" size={16} color={colors.muted} />
            <Text style={styles.label}>{it.label}</Text>
            <View style={styles.icon}>
              <Ionicons name={it.icon} size={17} color={colors.primary} />
            </View>
          </Pressable>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', gap: 10, paddingHorizontal: spacing.md, paddingVertical: 14 },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  label: { flex: 1, fontSize: 14, fontWeight: '600' },
  icon: {
    width: 34,
    height: 34,
    borderRadius: radius.tile,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
