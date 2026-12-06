import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { activeCycle, weightLogs } from '../../data';
import { colors, spacing } from '../../theme';
import { Btn, Card, EmptyState, PageHeader, Screen, Text } from '../../ui';

export default function Weights() {
  return (
    <Screen>
      <PageHeader title="متابعة الأوزان" subtitle="تابع متوسط وزن الطيور خلال الدورة" />

      <Card style={styles.summary}>
        <View style={{ gap: 2, alignItems: 'flex-start' }}>
          <Text style={styles.muted}>الدورة الحالية</Text>
          <Text style={styles.strong}>{activeCycle.name}</Text>
        </View>
        <Btn label="تسجيل وزن" icon="add" small onPress={() => {}} />
      </Card>

      {weightLogs.length === 0 ? (
        <Card>
          <EmptyState icon="scale-outline" title="لا توجد قياسات وزن" note="سجل أول قياس لبدء متابعة النمو." />
        </Card>
      ) : (
        <View style={{ gap: spacing.sm }}>
          {weightLogs.map((w) => (
            <Card key={w.id} style={styles.logCard}>
              <View style={styles.logHead}>
                <Text style={styles.logDate}>{w.date}</Text>
                <Text style={styles.logWeight}>{w.avgWeight} كجم</Text>
              </View>
              <Text style={styles.muted}>عينة {w.sample} طائر</Text>
            </Card>
          ))}
        </View>
      )}

      <Btn label="تفاصيل الأوزان" variant="soft" onPress={() => router.push('/cycles')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', justifyContent: 'space-between' },
  muted: { fontSize: 11.5, color: colors.muted },
  strong: { fontSize: 15, fontWeight: '800' },
  logCard: { gap: 4 },
  logHead: { flexDirection: 'row',
    direction: 'rtl', alignItems: 'center', justifyContent: 'space-between' },
  logDate: { fontSize: 13, fontWeight: '700' },
  logWeight: { fontSize: 15, fontWeight: '800', color: colors.primary },
});
