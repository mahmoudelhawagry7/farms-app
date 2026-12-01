import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './AppText';
import { Feather } from '@expo/vector-icons';
import { colors } from './theme';

const DAYS = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const toAr = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

export function Calendar({ today, reminders }: { today: Date; reminders: Record<number, string> }) {
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selected, setSelected] = useState<number | null>(today.getDate());
  const first = new Date(year, month, 1).getDay(); // 0 = Sunday
  const count = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const rows = Array.from({ length: cells.length / 7 }, (_, r) => cells.slice(r * 7, r * 7 + 7));
  const step = (d: number) => {
    const m = month + d;
    setMonth((m + 12) % 12);
    if (m < 0) setYear(year - 1);
    if (m > 11) setYear(year + 1);
    setSelected(null);
  };
  const isCur = month === today.getMonth() && year === today.getFullYear();
  return (
    <View style={{ gap: 10 }}>
      <View style={s.head}>
        <Pressable style={s.nav} onPress={() => step(-1)}>
          <Feather name="chevron-right" size={18} color={colors.text} />
        </Pressable>
        <Text style={s.month}>{MONTHS[month]} {toAr(year)}</Text>
        <Pressable style={s.nav} onPress={() => step(1)}>
          <Feather name="chevron-left" size={18} color={colors.text} />
        </Pressable>
      </View>
      <View style={s.row}>
        {DAYS.map((d) => (
          <Text key={d} style={s.dow}>{d}</Text>
        ))}
      </View>
      {rows.map((r, i) => (
        <View key={i} style={s.row}>
          {r.map((d, j) => {
            if (!d) return <View key={j} style={s.cellWrap} />;
            const isToday = isCur && d === today.getDate();
            const rem = isCur ? reminders[d] : undefined;
            const sel = selected === d;
            return (
              <View key={j} style={s.cellWrap}>
                <Pressable
                  onPress={() => setSelected(d)}
                  style={[s.cell, rem && s.cellRem, (isToday || sel) && s.cellToday]}
                >
                  <Text style={[s.dayNum, isToday && { fontWeight: '800' }]}>{d}</Text>
                  {rem ? <Text style={s.remText}>{rem}</Text> : null}
                </Pressable>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nav: { width: 36, height: 36, borderRadius: 10, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  month: { fontSize: 15, fontWeight: '800', color: colors.text },
  row: { flexDirection: 'row' },
  dow: { flex: 1, textAlign: 'center', fontSize: 11, color: colors.muted },
  cellWrap: { flex: 1, padding: 2, aspectRatio: 1 },
  cell: { flex: 1, borderRadius: 10, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  cellRem: { backgroundColor: colors.amberSoft, borderColor: '#F3D9A4' },
  cellToday: { backgroundColor: colors.primarySoft, borderColor: colors.primary, borderWidth: 1.5 },
  dayNum: { fontSize: 13, color: colors.text },
  remText: { fontSize: 8, color: '#B7791F' },
});
