import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { C, F } from '../tokens';
import { CHALLENGES } from '../data';
import Pill from '../components/Pill';
import SectionHeader from '../components/SectionHeader';

export default function ChallengesScreen() {
  const doneCount = CHALLENGES.filter(c => c.done).length;

  return (
    <ScrollView style={{ backgroundColor: C.bg }} showsVerticalScrollIndicator={false}>
      <SectionHeader
        sup="Niveau : Aventurier"
        title="Défis"
        accent="voyage"
        sub={`${doneCount}/${CHALLENGES.length} complétés · 650 XP gagnés`}
      />

      <View style={{ paddingHorizontal: 20, gap: 12 }}>
        {CHALLENGES.map((c, i) => (
          <View key={i} style={{
            backgroundColor: C.card, borderRadius: 14,
            borderWidth: 0.5, borderColor: c.done ? c.color + '55' : C.border,
            padding: 16, position: 'relative',
          }}>
            {c.done && (
              <View style={{
                position: 'absolute', top: 14, right: 14,
                width: 26, height: 26, borderRadius: 13, backgroundColor: C.teal,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Text style={{ color: C.bg, fontSize: 14 }}>✓</Text>
              </View>
            )}
            <View style={{ flexDirection: 'row', gap: 14, marginBottom: 14 }}>
              <View style={{
                width: 46, height: 46, borderRadius: 14,
                backgroundColor: c.color + '18', borderWidth: 0.5, borderColor: c.color + '44',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Text style={{ fontSize: 22 }}>{c.icon}</Text>
              </View>
              <View style={{ flex: 1, paddingRight: c.done ? 36 : 0 }}>
                <Text style={{ fontFamily: F.sansBold, fontSize: 14, color: C.text, marginBottom: 4 }}>{c.title}</Text>
                <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.muted, lineHeight: 18 }}>{c.desc}</Text>
              </View>
            </View>

            {/* Progress bar */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <View style={{ flex: 1, height: 3, backgroundColor: C.border, borderRadius: 99 }}>
                <View style={{ height: 3, width: `${c.progress * 100}%`, backgroundColor: c.color, borderRadius: 99 }} />
              </View>
              <Text style={{ fontFamily: F.sansBold, fontSize: 11, color: C.gold }}>+{c.xp} XP</Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 6 }}>
              <Pill label={c.cat} color={c.color} />
              <Pill label={`${Math.round(c.progress * 100)}%`} color={C.muted} />
            </View>
          </View>
        ))}
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}
