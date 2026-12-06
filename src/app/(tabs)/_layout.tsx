import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { colors } from '../../theme';

const icon = (name: keyof typeof Ionicons.glyphMap) =>
  function TabIcon({ color, focused }: { color: unknown; focused: boolean; size: number }) {
    const tint = typeof color === 'string' ? color : colors.muted;
    return (
      <View style={[styles.icon, focused && styles.iconActive]}>
        <Ionicons name={name} size={20} color={focused ? colors.primary : tint} />
      </View>
    );
  };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: styles.bar,
        tabBarLabelStyle: styles.label,
        tabBarItemStyle: { paddingTop: 6 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'الرئيسية', tabBarIcon: icon('home-outline') }} />
      <Tabs.Screen name="cycles" options={{ title: 'الدورات', tabBarIcon: icon('refresh-outline') }} />
      <Tabs.Screen name="sales" options={{ title: 'المبيعات', tabBarIcon: icon('bag-handle-outline') }} />
      <Tabs.Screen name="weights" options={{ title: 'الأوزان', tabBarIcon: icon('scale-outline') }} />
      <Tabs.Screen name="more" options={{ title: 'المزيد', tabBarIcon: icon('ellipsis-horizontal') }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 74,
    paddingBottom: 12,
    backgroundColor: colors.card,
    borderTopColor: colors.border,
  },
  label: { fontSize: 11, fontWeight: '600' },
  icon: { width: 38, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  iconActive: { backgroundColor: colors.primarySoft },
});
