import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { C, R } from '../theme';
import { Btn, Card, Chip, Row, Screen, s } from '../ui';

export default function Assistant() {
  const [draft, setDraft] = useState('');
  const [msgs, setMsgs] = useState<{ me: boolean; text: string }[]>([]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [
      ...m,
      { me: true, text: t },
      { me: false, text: 'تمام، راجع بيانات الدورة الحالية وأرجع لك بملخص الأوزان والمصاريف.' },
    ]);
    setDraft('');
  };

  return (
    <Screen
      title="مساعد المزرعة الذكي"
      subtitle="معلومات جديدة عن الدورات والأوزان والمبيعات"
      right={<Btn title="إبدأ من جديد" variant="soft" style={{ height: 36, paddingHorizontal: 12 }} onPress={() => setMsgs([])} />}>
      <Card style={{ backgroundColor: C.blueSoft, borderColor: 'transparent', gap: 4 }}>
        <Text style={{ fontSize: 12, color: C.blue, textAlign: 'right' }}>
          💡 تلميح: إضغط جديد لمتابعة الدورة الحالية والمبيعات كل الأسبوع.
        </Text>
      </Card>
      <Card style={{ backgroundColor: C.amberSoft, borderColor: 'transparent', gap: 6 }}>
        <Text style={{ fontSize: 12, fontWeight: '800', color: C.amber, textAlign: 'right' }}>⚠️ يلزم إعداد مفتاح OpenRouter لاستخدام المساعد</Text>
        <Text style={{ fontSize: 12, color: '#8A5A12', textAlign: 'right' }}>
          المساعد متاح في وضع الإعدادات: إضغط مفتاح أو علّم الإعدادات.
        </Text>
      </Card>

      <Card style={{ alignItems: 'center', gap: 10, paddingVertical: 26 }}>
        <View style={{ width: 54, height: 54, borderRadius: 16, backgroundColor: C.greenSoft, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 22 }}>💬</Text>
        </View>
        <Text style={{ fontSize: 18, fontWeight: '800', color: C.text, textAlign: 'center' }}>أهلاً بك في مساعد المزرعة الذكي</Text>
        <Text style={{ fontSize: 12, color: C.muted, textAlign: 'center' }}>إسألني عن الدورات والأوزان والمصاريف، أو أطلب ملخصاً سريعاً لمزرعتك.</Text>
        <Row style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
          <Chip label="عمر الدورة والتغذية" onPress={() => send('ما عمر الدورة الحالية والتغذية المناسبة؟')} />
          <Chip label="آخرين" onPress={() => send('أرني آخر التحديثات')} />
          <Chip label="ملخص الدورة" onPress={() => send('أعطني ملخص الدورة')} />
        </Row>
      </Card>

      {msgs.map((m, i) => (
        <View
          key={i}
          style={{
            alignSelf: m.me ? 'flex-end' : 'flex-start',
            backgroundColor: m.me ? C.green : C.card,
            borderWidth: m.me ? 0 : 1,
            borderColor: C.line,
            padding: 12,
            borderRadius: R.md,
            maxWidth: '85%',
          }}>
          <Text style={{ fontSize: 13, color: m.me ? '#FFFFFF' : C.text, textAlign: 'right' }}>{m.text}</Text>
        </View>
      ))}

      <View style={a.inputRow}>
        <Pressable onPress={() => send(draft)} style={a.send}>
          <Text style={{ color: '#FFFFFF', fontSize: 16 }}>↑</Text>
        </Pressable>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={() => send(draft)}
          placeholder="اكتب سؤالك عن مزرعتك"
          placeholderTextColor={C.faint}
          style={[s.input, { flex: 1 }]}
        />
      </View>
    </Screen>
  );
}

const a = {
  inputRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8 },
  send: { width: 44, height: 44, borderRadius: 12, backgroundColor: C.green, alignItems: 'center' as const, justifyContent: 'center' as const },
};
