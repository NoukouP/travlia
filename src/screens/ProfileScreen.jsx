import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { C, F } from '../tokens';
import { BUDGET_CATS, TRANSACTIONS } from '../data';
import Pill from '../components/Pill';
import SectionHeader from '../components/SectionHeader';
import SubTabBar from '../components/SubTabBar';
import SettingsScreen from './SettingsScreen';

// ── Donut Chart ────────────────────────────────────────────────
function DonutChart({ pct }) {
  const r = 68, cx = 80, cy = 80, sw = 13;
  const circ = 2 * Math.PI * r;
  return (
    <View style={{ position: 'relative', width: 160, height: 160 }}>
      <Svg width="160" height="160" viewBox="0 0 160 160">
        <Defs>
          <LinearGradient id="dg" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={C.gold} />
            <Stop offset="100%" stopColor={C.coral} />
          </LinearGradient>
        </Defs>
        <Circle cx={cx} cy={cy} r={r} fill="none" stroke={C.border} strokeWidth={sw} />
        <Circle
          cx={cx} cy={cy} r={r} fill="none" stroke="url(#dg)" strokeWidth={sw}
          strokeDasharray={`${pct * circ} ${circ}`}
          strokeDashoffset={circ * 0.25}
          strokeLinecap="round"
        />
      </Svg>
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: F.serif, fontSize: 24, color: C.gold }}>{Math.round(pct * 100)}%</Text>
        <Text style={{ fontFamily: F.sans, fontSize: 9, color: C.muted, textTransform: 'uppercase', letterSpacing: 0.8 }}>UTILISÉ</Text>
      </View>
    </View>
  );
}

// ── Budget Screen ──────────────────────────────────────────────
function BudgetScreen() {
  const [view, setView] = useState('voyage');
  const total = 250000, spent = 200000, remaining = total - spent;

  return (
    <ScrollView style={{ backgroundColor: C.bg }} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={{ paddingHorizontal: 20, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.text }}>
          Budget <Text style={{ color: C.gold }}>Japon</Text>
        </Text>
        <View style={{ flexDirection: 'row', backgroundColor: C.card, borderRadius: 99, padding: 3, borderWidth: 0.5, borderColor: C.border }}>
          {[['voyage', 'Par voyage'], ['jour', 'Par jour']].map(([v, lbl]) => (
            <TouchableOpacity key={v} onPress={() => setView(v)} style={{
              paddingHorizontal: 12, paddingVertical: 5, borderRadius: 99,
              backgroundColor: view === v ? C.gold : 'transparent',
            }}>
              <Text style={{ fontFamily: view === v ? F.sansBold : F.sans, fontSize: 10, color: view === v ? C.bg : C.muted }}>
                {lbl}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Donut + summary */}
      <View style={{ marginHorizontal: 20, marginBottom: 14, backgroundColor: C.card, borderRadius: 16, padding: 18, borderWidth: 0.5, borderColor: C.border, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <DonutChart pct={spent / total} />
        <View style={{ flex: 1, gap: 10 }}>
          {[[C.gold, 'Budget total', `¥${(total / 1000).toFixed(0)}k`], [C.coral, 'Dépensé', `¥${(spent / 1000).toFixed(0)}k`], [C.teal, 'Restant', `¥${(remaining / 1000).toFixed(0)}k`]].map(([col, lbl, val]) => (
            <View key={lbl} style={{ backgroundColor: C.bg, borderRadius: 10, padding: 9, borderWidth: 0.5, borderColor: C.border }}>
              <Text style={{ fontFamily: F.sans, fontSize: 9, color: C.muted, textTransform: 'uppercase', letterSpacing: 0.8 }}>{lbl}</Text>
              <Text style={{ fontFamily: F.serif, fontSize: 16, color: col, marginTop: 2 }}>{val}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* AI tip */}
      <View style={{ marginHorizontal: 20, marginBottom: 14, backgroundColor: 'rgba(78,205,196,0.07)', borderRadius: 12, padding: 12, borderWidth: 0.5, borderColor: C.teal + '2A', flexDirection: 'row', gap: 10 }}>
        <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: C.teal, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 11, color: C.bg }}>✦</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: F.sansBold, fontSize: 10, color: C.teal, marginBottom: 3, textTransform: 'uppercase', letterSpacing: 0.8 }}>Astuce IA</Text>
          <Text style={{ fontFamily: F.sans, fontSize: 12, color: 'rgba(240,238,232,0.75)', lineHeight: 19 }}>
            À ce rythme, vous dépasserez votre budget restaurant dans 3 jours — pensez à un repas konbini ou à cuisiner une soirée.
          </Text>
        </View>
      </View>

      {/* Categories */}
      <View style={{ paddingHorizontal: 20 }}>
        <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 }}>Par catégorie</Text>
        <View style={{ gap: 9, marginBottom: 20 }}>
          {BUDGET_CATS.map((cat, i) => (
            <View key={i} style={{
              backgroundColor: C.card, borderRadius: 12, borderWidth: 0.5, borderColor: C.border,
              borderLeftWidth: 3, borderLeftColor: cat.color, padding: 12,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ fontSize: 15 }}>{cat.icon}</Text>
                  <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.text }}>{cat.lbl}</Text>
                </View>
                <Text style={{ fontFamily: F.sansBold, fontSize: 12, color: cat.color }}>¥{cat.spent.toLocaleString()}</Text>
              </View>
              <View style={{ height: 3, backgroundColor: C.border, borderRadius: 99 }}>
                <View style={{ height: 3, width: `${(cat.spent / cat.total) * 100}%`, backgroundColor: cat.color, borderRadius: 99, opacity: 0.75 }} />
              </View>
            </View>
          ))}
        </View>

        {/* Transactions */}
        <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 }}>
          Dernières transactions
        </Text>
        <View style={{ backgroundColor: C.card, borderRadius: 14, overflow: 'hidden', borderWidth: 0.5, borderColor: C.border, marginBottom: 20 }}>
          {TRANSACTIONS.map((t, i) => (
            <View key={i} style={{
              flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12,
              borderBottomWidth: i < TRANSACTIONS.length - 1 ? 0.5 : 0, borderBottomColor: C.border,
            }}>
              <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 17 }}>{t.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.text }}>{t.name}</Text>
                <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted }}>{t.date}</Text>
              </View>
              <Text style={{ fontFamily: F.sansBold, fontSize: 13, color: C.coral }}>{t.amt}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* FAB */}
      <View style={{ paddingHorizontal: 20, paddingBottom: 20, alignItems: 'flex-end' }}>
        <TouchableOpacity style={{
          width: 52, height: 52, borderRadius: 26, backgroundColor: C.gold,
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Text style={{ fontSize: 26, color: C.bg, lineHeight: 30 }}>+</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ── Dashboard Screen ───────────────────────────────────────────
function DashboardScreen() {
  const metrics = [
    { lbl: 'Pays visités', val: '12', color: C.gold, badge: '+3 cette année', icon: '🌍' },
    { lbl: 'Photos intégrées', val: '847', color: C.teal, badge: '+124 ce voyage', icon: '📸' },
    { lbl: 'Défis réalisés', val: '18', color: C.purple, badge: '+2 cette semaine', icon: '🏆' },
    { lbl: 'KM parcourus', val: '24.3k', color: C.coral, badge: '+2,100 km', icon: '✈️' },
  ];
  const levels = ['Explorateur', 'Aventurier', 'Nomade', 'Légende'];
  const xp = 2850, xpMax = 4000, lvl = 1;

  return (
    <ScrollView style={{ backgroundColor: C.bg }} showsVerticalScrollIndicator={false}>
      <SectionHeader title="Tableau de" accent="bord" sub="Votre profil voyageur · Avril 2026" />

      {/* Profile card */}
      <View style={{
        marginHorizontal: 20, marginBottom: 16,
        backgroundColor: C.card2, borderRadius: 16, padding: 18,
        borderWidth: 0.5, borderColor: C.borderMed,
        flexDirection: 'row', alignItems: 'center', gap: 14,
      }}>
        <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 24 }}>🧭</Text>
        </View>
        <View>
          <Text style={{ fontFamily: F.sansBold, fontSize: 15, color: C.text }}>Alex Dumont</Text>
          <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.muted }}>En voyage · Tokyo, Japon</Text>
          <Pill label={`✦ ${levels[lvl]}`} color={C.gold} />
        </View>
      </View>

      {/* KPI grid */}
      <View style={{ paddingHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        {metrics.map((m, i) => (
          <View key={i} style={{ width: '47%', backgroundColor: C.card, borderRadius: 14, padding: 18, borderWidth: 0.5, borderColor: C.border }}>
            <Text style={{ fontSize: 22, marginBottom: 8 }}>{m.icon}</Text>
            <Text style={{ fontFamily: F.serif, fontSize: 28, color: m.color, lineHeight: 34 }}>{m.val}</Text>
            <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.muted, marginVertical: 5 }}>{m.lbl}</Text>
            <View style={{ alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 99, backgroundColor: m.color + '18', borderWidth: 0.5, borderColor: m.color + '40' }}>
              <Text style={{ fontFamily: F.sansBold, fontSize: 9, color: m.color }}>↑ {m.badge}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* XP bar */}
      <View style={{ marginHorizontal: 20, backgroundColor: C.card, borderRadius: 14, padding: 18, borderWidth: 0.5, borderColor: C.border }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }}>
          <View>
            <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, marginBottom: 3, textTransform: 'uppercase', letterSpacing: 1 }}>Niveau actuel</Text>
            <Text style={{ fontFamily: F.serif, fontSize: 20, color: C.gold }}>{levels[lvl]}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, marginBottom: 3, textTransform: 'uppercase', letterSpacing: 1 }}>Prochain niveau</Text>
            <Text style={{ fontFamily: F.sans, fontSize: 15, color: C.text }}>{levels[lvl + 1]}</Text>
          </View>
        </View>

        {/* XP progress bar with milestones */}
        <View style={{ height: 8, backgroundColor: C.border, borderRadius: 99, marginBottom: 12, position: 'relative' }}>
          <View style={{ height: 8, width: `${(xp / xpMax) * 100}%`, backgroundColor: C.gold, borderRadius: 99 }} />
          {levels.map((_, i) => (
            <View key={i} style={{
              position: 'absolute', top: -2, left: `${(i / (levels.length - 1)) * 100}%`,
              width: 12, height: 12, borderRadius: 99,
              backgroundColor: i <= lvl ? C.gold : C.card2,
              borderWidth: 2, borderColor: C.bg,
              marginLeft: -6,
            }} />
          ))}
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontFamily: F.sansBold, fontSize: 11, color: C.gold }}>{xp.toLocaleString()} XP</Text>
          <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.muted }}>{xpMax.toLocaleString()} XP</Text>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          {levels.map((l, i) => (
            <Text key={i} style={{ flex: 1, fontFamily: F.sans, fontSize: 9, color: i === lvl ? C.gold : C.dim, textAlign: 'center' }}>{l}</Text>
          ))}
        </View>
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

// ── Profile Tab ────────────────────────────────────────────────
export default function ProfileScreen() {
  const [sub, setSub] = useState('dashboard');
  const [showSettings, setShowSettings] = useState(false);

  if (showSettings) return <SettingsScreen onBack={() => setShowSettings(false)} />;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ paddingTop: 56, backgroundColor: C.surface, borderBottomWidth: 0.5, borderBottomColor: C.border }}>
        {/* Settings button */}
        <View style={{ alignItems: 'flex-end', paddingHorizontal: 16, paddingTop: 10 }}>
          <TouchableOpacity
            onPress={() => setShowSettings(true)}
            style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: C.card, borderWidth: 0.5, borderColor: C.border, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text style={{ fontSize: 16 }}>⚙️</Text>
          </TouchableOpacity>
        </View>
        {/* Sub tabs */}
        <View style={{ flexDirection: 'row' }}>
          {[['dashboard', 'KPIs'], ['budget', 'Budget']].map(([id, lbl]) => (
            <TouchableOpacity key={id} onPress={() => setSub(id)} style={{
              flex: 1, paddingVertical: 11, alignItems: 'center',
              borderBottomWidth: 2, borderBottomColor: sub === id ? C.gold : 'transparent',
            }}>
              <Text style={{ fontFamily: sub === id ? F.sansBold : F.sans, fontSize: 13, color: sub === id ? C.gold : C.muted }}>
                {lbl}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={{ flex: 1 }}>
        {sub === 'dashboard' ? <DashboardScreen /> : <BudgetScreen />}
      </View>
    </View>
  );
}
