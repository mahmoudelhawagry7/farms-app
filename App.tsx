import React from 'react';
import { I18nManager, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius } from './src/theme';
import { Card, EmptyBox, PrimaryButton, SectionTitle, StatCard, TabBar } from './src/components';
import { Calendar } from './src/Calendar';

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

// Static sample data from the design. Replace with API data later.
const data = {
  cycleDb: 'manfaz_db',
  temp: 22,
  remaining: 200,
  cost: '502,000.00',
  sales: '0.00',
  profit: '-502,000.00',
  mortality: '0.0%',
  feedKg: 500,
  age: 14,
};
const TODAY = new Date(2026, 10, 25);

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.root} edges={['top']}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={s.header}>
            <View style={s.brand}>
              <Text style={s.brandText}>Farms</Text>
              <View style={s.logo} />
            </View>
            <View style={s.headerActions}>
              <Pressable style={s.iconBtn}><Feather name="moon" size={18} color={colors.text} /></Pressable>
              <Pressable style={s.iconBtn}><Feather name="bell" size={18} color={colors.text} /></Pressable>
            </View>
          </View>

          {/* Hero */}
          <Card style={{ gap: 12, padding: 22 }}>
            <Text style={s.eyebrow}>لوحة متابعة المزرعة</Text>
            <Text style={s.hero}>أهلاً بك في مزرعتك</Text>
            <Text style={s.heroSub}>كل اللي محتاج تتابعه، مرتب قدامك في مكان واحد.</Text>
            <PrimaryButton label="تفاصيل الدورة" />
          </Card>

          {/* Weather */}
          <View style={s.weather}>
            <Text style={s.weatherTitle}>الطقس المحلي</Text>
            <Text style={s.weatherTemp}>{data.temp}°</Text>
          </View>

          {/* Current cycle */}
          <SectionTitle title="الدورة الحالية" subtitle="تطور متوسط الوزن خلال الدورة الحالية" />
          <View style={s.cycleRow}>
            <View style={s.cycleChip}>
              <View style={s.cycleIcon}><Feather name="database" size={16} color="#fff" /></View>
              <View>
                <Text style={s.chipLabel}>الدورة الحالية</Text>
                <Text style={s.chipValue}>{data.cycleDb}</Text>
              </View>
            </View>
            <PrimaryButton label="تفاصيل الدورة" />
          </View>

          <View style={s.grid}>
            <StatCard label="الفراخ المتبقية" value={String(data.remaining)} note="100.0% من بداية الدورة" blob={colors.blobMint} />
            <StatCard label="تكلفة الدورة" value={data.cost} unit="ج.م" note="إجمالي التكلفة الحالية" blob={colors.blobSky} />
          </View>
          <View style={s.grid}>
            <StatCard label="مبيعات الدورة" value={data.sales} unit="ج.م" note="إجمالي المبيعات" blob={colors.blobPeach} />
            <StatCard label="صافي الربح" value={data.profit} unit="ج.م" note="لا توجد مبيعات حتى الآن" blob={colors.blobLilac} valueColor={colors.danger} />
          </View>
          <View style={s.grid}>
            <StatCard label="نسبة النفوق" value={data.mortality} note="0 طائر نافق" blob={colors.blobMint} />
            <StatCard label="متوسط الوزن" value="—" note="لم يتم تسجيل أوزان بعد" blob={colors.blobSky} />
          </View>
          <View style={s.grid}>
            <StatCard label="استهلاك العلف" value={String(data.feedKg)} unit="كجم" note="20 شيكارة · 500,000.00 ج.م" blob={colors.blobPeach} />
            <StatCard label="عمر الدورة" value={String(data.age)} note="يوم منذ بداية الدورة" blob={colors.blobLilac} />
          </View>

          {/* Prices */}
          <Card style={s.prices}>
            <Text style={s.priceTitle}>أسعار الدواجن اليوم</Text>
            <Text style={s.heroSub}>تابع آخر أسعار الدواجن والكتاكيت من البورصة</Text>
            <Pressable style={s.linkRow}>
              <Text style={s.link}>عرض الأسعار</Text>
              <Feather name="arrow-left" size={14} color={colors.primary} />
            </Pressable>
          </Card>

          {/* Calendar */}
          <Card style={{ gap: 12 }}>
            <SectionTitle title="تقويم التذكيرات" subtitle="اضغط على اليوم لعرض التذكيرات" />
            <Calendar today={TODAY} reminders={{ 12: 'تحصين' }} />
          </Card>

          {/* Cost index */}
          <Card style={{ gap: 14, alignItems: 'stretch' }}>
            <SectionTitle title="مؤشر تكلفة الدورة" subtitle="تكلفة الشراء والمصاريف مقارنة بالمبيعات" />
            <View style={s.ring}><Text style={s.ringText}>0%</Text></View>
          </Card>

          {/* Profit across cycles */}
          <Card style={{ gap: 14 }}>
            <SectionTitle title="صافي الربح عبر الدورات" subtitle="مقارنة الربح والخسارة بين الدورات" />
            <EmptyBox text="لا توجد بيانات كافية بعد" />
          </Card>

          {/* Weights */}
          <Card style={{ gap: 14 }}>
            <View style={s.weightsHead}>
              <View style={{ gap: 4, flex: 1 }}>
                <Text style={s.sectionTitleInline}>متابعة الأوزان</Text>
                <Text style={s.heroSub}>تطور متوسط الوزن خلال الدورة الحالية</Text>
              </View>
              <Text style={s.link}>تفاصيل الأوزان</Text>
            </View>
            <EmptyBox text="لا توجد قياسات وزن لعرض الرسم البياني." />
          </Card>
        </ScrollView>

        <Pressable style={s.fab}><Feather name="message-square" size={22} color="#fff" /></Pressable>
        <TabBar />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, direction: 'rtl' },
  content: { padding: 14, gap: 14, paddingBottom: 90 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandText: { fontSize: 20, fontWeight: '800', color: colors.text },
  logo: { width: 34, height: 34, borderRadius: 11, backgroundColor: colors.blobMint },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  eyebrow: { fontSize: 13, fontWeight: '700', color: colors.primary, textAlign: 'right' },
  hero: { fontSize: 32, fontWeight: '800', color: colors.text, textAlign: 'right' },
  heroSub: { fontSize: 13, color: colors.muted, textAlign: 'right', lineHeight: 20 },
  weather: { backgroundColor: colors.primaryDark, borderRadius: radius.card, paddingHorizontal: 22, paddingVertical: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  weatherTitle: { color: '#fff', fontSize: 15, fontWeight: '700' },
  weatherTemp: { color: '#fff', fontSize: 20, fontWeight: '800' },
  cycleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cycleChip: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 8 },
  cycleIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  chipLabel: { fontSize: 10, color: colors.muted, textAlign: 'right' },
  chipValue: { fontSize: 14, fontWeight: '800', color: colors.text, textAlign: 'right' },
  grid: { flexDirection: 'row', gap: 12 },
  prices: { borderEndWidth: 4, borderEndColor: colors.primary, gap: 8 },
  priceTitle: { fontSize: 18, fontWeight: '800', color: colors.text, textAlign: 'right' },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  link: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  ring: { alignSelf: 'center', width: 140, height: 140, borderRadius: 70, borderWidth: 10, borderColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  ringText: { fontSize: 26, fontWeight: '800', color: colors.text },
  weightsHead: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 },
  sectionTitleInline: { fontSize: 22, fontWeight: '800', color: colors.text, textAlign: 'right' },
  fab: { position: 'absolute', left: 16, bottom: 92, width: 52, height: 52, borderRadius: 18, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', elevation: 6, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
});
