import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Animated,
} from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop, Line } from 'react-native-svg';
import { C, F } from '../tokens';
import { MONTHS, CUR_MONTH_IDX, LIVE_ALERTS, ALERT_CFG } from '../data';
import Pill from '../components/Pill';
import SectionHeader from '../components/SectionHeader';

// ── Pulsing dot ────────────────────────────────────────────────
function PulseDot({ color }) {
  const anim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 0.4, duration: 700, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <Animated.View style={{
      width: 7, height: 7, borderRadius: 99,
      backgroundColor: color, opacity: anim,
    }} />
  );
}

// ── Live Trip Section ──────────────────────────────────────────
function LiveTripSection() {
  const [expanded, setExpanded] = useState(null);
  const [dismissed, setDismissed] = useState([]);
  const visible = LIVE_ALERTS.filter(a => !dismissed.includes(a.id));

  return (
    <View style={{ paddingHorizontal: 20, paddingBottom: 24 }}>
      {/* Trip status banner */}
      <View style={{
        backgroundColor: C.card2,
        borderRadius: 16,
        borderWidth: 0.5,
        borderColor: C.gold + '33',
        padding: 16,
        marginBottom: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
      }}>
        <View style={{
          width: 46, height: 46, borderRadius: 14,
          backgroundColor: C.gold + '33',
          borderWidth: 0.5, borderColor: C.gold + '44',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Text style={{ fontSize: 22 }}>🇯🇵</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 3 }}>
            <PulseDot color={C.teal} />
            <Text style={{ fontFamily: F.sansBold, fontSize: 10, color: C.teal, textTransform: 'uppercase', letterSpacing: 1 }}>
              Voyage en cours
            </Text>
          </View>
          <Text style={{ fontFamily: F.sansBold, fontSize: 15, color: C.text }}>Tokyo, Japon</Text>
          <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.muted, marginTop: 1 }}>
            J+4 · Hakone demain · 8 jours restants
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.muted }}>21 Avr</Text>
          <Text style={{ fontFamily: F.sansBold, fontSize: 11, color: C.gold, marginTop: 2 }}>14:32 JST</Text>
        </View>
      </View>

      {/* Section header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <PulseDot color={C.coral} />
          <Text style={{ fontFamily: F.sansBold, fontSize: 10, color: C.text, textTransform: 'uppercase', letterSpacing: 1.5 }}>
            Alertes en temps réel
          </Text>
        </View>
        <View style={{ flex: 1, height: 0.5, backgroundColor: C.border }} />
        <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted }}>{visible.length} actives</Text>
      </View>

      {/* Alert cards */}
      <View style={{ gap: 9 }}>
        {visible.map(alert => {
          const cfg = ALERT_CFG[alert.type];
          const isOpen = expanded === alert.id;
          return (
            <View key={alert.id} style={{
              borderRadius: 13,
              backgroundColor: cfg.bg,
              borderWidth: 0.5,
              borderColor: cfg.border,
              overflow: 'hidden',
            }}>
              <TouchableOpacity
                onPress={() => setExpanded(isOpen ? null : alert.id)}
                style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 13 }}
                activeOpacity={0.7}
              >
                <View style={{
                  width: 34, height: 34, borderRadius: 10,
                  backgroundColor: cfg.color + '22',
                  borderWidth: 0.5, borderColor: cfg.color + '44',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 16 }}>{alert.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 3 }}>
                    <Pill label={alert.cat} color={cfg.color} />
                    <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted }}>{alert.time}</Text>
                  </View>
                  <Text style={{ fontFamily: F.sansBold, fontSize: 13, color: C.text, lineHeight: 18 }}>
                    {alert.title}
                  </Text>
                  {isOpen && (
                    <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.muted, lineHeight: 19, marginTop: 7 }}>
                      {alert.desc}
                    </Text>
                  )}
                </View>
                <Text style={{ color: C.muted, fontSize: 12, marginTop: 4 }}>{isOpen ? '▲' : '▼'}</Text>
              </TouchableOpacity>
              {isOpen && (
                <View style={{ paddingHorizontal: 14, paddingBottom: 13, alignItems: 'flex-end' }}>
                  <TouchableOpacity
                    onPress={() => { setDismissed(d => [...d, alert.id]); setExpanded(null); }}
                    style={{
                      paddingHorizontal: 12, paddingVertical: 4, borderRadius: 99,
                      borderWidth: 0.5, borderColor: C.border,
                    }}
                  >
                    <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted }}>Ignorer</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })}
        {visible.length === 0 && (
          <View style={{ alignItems: 'center', paddingVertical: 20 }}>
            <Text style={{ fontSize: 28, marginBottom: 8 }}>✅</Text>
            <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.muted }}>Aucune alerte active</Text>
          </View>
        )}
      </View>

      {/* AI tip */}
      <View style={{
        marginTop: 14,
        backgroundColor: 'rgba(78,205,196,0.1)',
        borderRadius: 12,
        padding: 12,
        borderWidth: 0.5,
        borderColor: C.teal + '28',
        flexDirection: 'row',
        gap: 10,
      }}>
        <View style={{
          width: 22, height: 22, borderRadius: 11,
          backgroundColor: C.gold,
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Text style={{ color: C.bg, fontSize: 10, fontFamily: F.sansBold }}>✦</Text>
        </View>
        <Text style={{ fontFamily: F.sans, fontSize: 12, color: 'rgba(240,238,232,0.72)', lineHeight: 19, flex: 1 }}>
          <Text style={{ color: C.teal, fontFamily: F.sansBold }}>Conseil IA · </Text>
          Demain à Hakone, le dernier bus pour l'onsen part à 20h45. Prévoyez de quitter le musée Pola avant 19h30.
        </Text>
      </View>
    </View>
  );
}

// ── Budget Widget ──────────────────────────────────────────────
function HomeBudgetWidget() {
  const total = 250000, spent = 200000, remaining = total - spent;
  const pct = spent / total;
  const r = 34, cx = 40, cy = 40, sw = 7;
  const circ = 2 * Math.PI * r;

  const cats = [
    { lbl: 'Hébergement', color: C.purple, spent: 68000, total: 100000 },
    { lbl: 'Transport', color: C.teal, spent: 52000, total: 65000 },
    { lbl: 'Resto', color: C.coral, spent: 31000, total: 40000 },
    { lbl: 'Activités', color: C.gold, spent: 18000, total: 30000 },
  ];

  const lastTx = [
    { name: 'Hotel Shinjuku', amt: '−¥18,400', icon: '🏨', date: '20 Avr' },
    { name: 'JR Pass 14j', amt: '−¥50,000', icon: '🚄', date: '19 Avr' },
    { name: 'Tsukiji Market', amt: '−¥3,200', icon: '🐟', date: '19 Avr' },
  ];

  return (
    <View style={{ paddingHorizontal: 20, paddingBottom: 24 }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Text style={{ fontFamily: F.sansBold, fontSize: 10, color: C.text, textTransform: 'uppercase', letterSpacing: 1.5 }}>
          Budget voyage
        </Text>
        <View style={{ flex: 1, height: 0.5, backgroundColor: C.border }} />
        <Text style={{ fontFamily: F.sansBold, fontSize: 10, color: C.gold }}>Japon · 12 jours</Text>
      </View>

      <View style={{
        backgroundColor: C.card, borderRadius: 16,
        borderWidth: 0.5, borderColor: C.border, padding: 16, marginBottom: 10,
      }}>
        {/* Donut + KPIs */}
        <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center', marginBottom: 16 }}>
          <View style={{ width: 80, height: 80, flexShrink: 0 }}>
            <Svg width="80" height="80" viewBox="0 0 80 80">
              <Defs>
                <LinearGradient id="hdg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <Stop offset="0%" stopColor={C.gold} />
                  <Stop offset="100%" stopColor={C.coral} />
                </LinearGradient>
              </Defs>
              <Circle cx={cx} cy={cy} r={r} fill="none" stroke={C.border} strokeWidth={sw} />
              <Circle
                cx={cx} cy={cy} r={r} fill="none" stroke="url(#hdg)" strokeWidth={sw}
                strokeDasharray={`${pct * circ} ${circ}`}
                strokeDashoffset={circ * 0.25}
                strokeLinecap="round"
              />
            </Svg>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: F.serif, fontSize: 14, color: C.gold }}>
                {Math.round(pct * 100)}%
              </Text>
              <Text style={{ fontFamily: F.sans, fontSize: 7, color: C.muted }}>utilisé</Text>
            </View>
          </View>
          <View style={{ flex: 1, gap: 8 }}>
            {[[C.gold, 'Budget total', `¥${(total / 1000).toFixed(0)}k`], [C.coral, 'Dépensé', `¥${(spent / 1000).toFixed(0)}k`], [C.teal, 'Restant', `¥${(remaining / 1000).toFixed(0)}k`]].map(([col, lbl, val]) => (
              <View key={lbl} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <View style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: col }} />
                  <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.muted }}>{lbl}</Text>
                </View>
                <Text style={{ fontFamily: F.serif, fontSize: 14, color: col }}>{val}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Category bars */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {cats.map((cat, i) => (
            <View key={cat.lbl} style={{ width: '47%' }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted }}>{cat.lbl}</Text>
                <Text style={{ fontFamily: F.sansBold, fontSize: 10, color: cat.color }}>
                  ¥{(cat.spent / 1000).toFixed(0)}k
                </Text>
              </View>
              <View style={{ height: 3, backgroundColor: C.border, borderRadius: 99 }}>
                <View style={{ height: 3, width: `${(cat.spent / cat.total) * 100}%`, backgroundColor: cat.color, borderRadius: 99, opacity: 0.85 }} />
              </View>
            </View>
          ))}
        </View>

        {/* AI warning */}
        <View style={{
          backgroundColor: 'rgba(255,107,107,0.07)', borderRadius: 10, padding: 10,
          borderWidth: 0.5, borderColor: C.coral + '28', flexDirection: 'row', gap: 8, marginBottom: 14,
        }}>
          <Text style={{ fontSize: 13 }}>⚠️</Text>
          <Text style={{ fontFamily: F.sans, fontSize: 11, color: 'rgba(240,238,232,0.72)', lineHeight: 17, flex: 1 }}>
            <Text style={{ color: C.coral, fontFamily: F.sansBold }}>Alerte IA · </Text>
            Budget restaurant dépassé dans ~3 jours à ce rythme. Pensez aux konbini ou au marché Tsukiji.
          </Text>
        </View>

        {/* Transactions label */}
        <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, letterSpacing: 1.3, textTransform: 'uppercase', marginBottom: 10 }}>
          Dernières dépenses
        </Text>
        <View style={{ borderRadius: 10, overflow: 'hidden', borderWidth: 0.5, borderColor: C.border }}>
          {lastTx.map((t, i) => (
            <View key={i} style={{
              flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10,
              backgroundColor: C.bg,
              borderBottomWidth: i < lastTx.length - 1 ? 0.5 : 0,
              borderBottomColor: C.border,
            }}>
              <View style={{ width: 30, height: 30, borderRadius: 8, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 14 }}>{t.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.text }}>{t.name}</Text>
                <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted }}>{t.date}</Text>
              </View>
              <Text style={{ fontFamily: F.sansBold, fontSize: 12, color: C.coral }}>{t.amt}</Text>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={{
        width: '100%', height: 42, borderRadius: 12,
        borderWidth: 0.5, borderColor: C.gold + '55',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <Text style={{ fontFamily: F.sansBold, fontSize: 13, color: C.gold }}>Voir le budget complet →</Text>
      </TouchableOpacity>
    </View>
  );
}

// ── Destination Card ───────────────────────────────────────────
function DestinationCard({ d }) {
  return (
    <View style={{
      marginHorizontal: 20, marginBottom: 20, borderRadius: 16,
      backgroundColor: C.card, borderWidth: 0.5, borderColor: C.gold + '44', overflow: 'hidden',
    }}>
      <View style={{ padding: 18 }}>
        {/* Header row */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
          <View style={{
            width: 46, height: 46, borderRadius: 12, backgroundColor: C.card2,
            borderWidth: 0.5, borderColor: C.borderMed,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Text style={{ fontFamily: F.sansBold, fontSize: 13, color: C.muted, letterSpacing: 0.5 }}>{d.code}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.text }}>{d.country}</Text>
            <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.muted, marginTop: 3 }}>{d.reason}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontFamily: F.serif, fontSize: 36, color: C.gold, lineHeight: 40 }}>{d.trend}%</Text>
            <Text style={{ fontFamily: F.sans, fontSize: 9, color: C.muted, textTransform: 'uppercase', letterSpacing: 1.2 }}>tendance</Text>
          </View>
        </View>

        {/* Trend bar */}
        <View style={{ height: 3, backgroundColor: C.border, borderRadius: 99, marginBottom: 14 }}>
          <View style={{ height: 3, width: `${d.trend}%`, backgroundColor: C.gold, borderRadius: 99 }} />
        </View>

        {/* Tags */}
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {d.tags.map(t => <Pill key={t} label={t} color={C.teal} />)}
        </View>

        {/* AI paragraph */}
        <View style={{
          backgroundColor: 'rgba(78,205,196,0.07)', borderRadius: 10, padding: 12,
          borderWidth: 0.5, borderColor: C.teal + '28', flexDirection: 'row', gap: 10, marginBottom: 16,
        }}>
          <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: C.teal, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 11, color: C.bg }}>✦</Text>
          </View>
          <Text style={{ fontFamily: F.sans, fontSize: 12, color: 'rgba(240,238,232,0.78)', lineHeight: 20, flex: 1 }}>
            {d.ai}
          </Text>
        </View>

        <TouchableOpacity style={{
          height: 48, borderRadius: 12,
          backgroundColor: C.gold,
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Text style={{ fontFamily: F.sansBold, fontSize: 14, color: C.bg }}>Planifier ce voyage →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── Home Screen ────────────────────────────────────────────────
export default function HomeScreen() {
  const [selMonth, setSelMonth] = useState(CUR_MONTH_IDX);
  const [selDest, setSelDest] = useState(null);
  const stripRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      if (stripRef.current) {
        stripRef.current.scrollTo({ x: CUR_MONTH_IDX * 77, animated: true });
      }
    }, 300);
  }, []);

  const monthData = MONTHS[selMonth];

  const handleMonthClick = (i) => {
    setSelMonth(i);
    setSelDest(null);
  };

  const handleDestClick = (dest) => {
    setSelDest(prev => prev?.code === dest.code ? null : dest);
  };

  return (
    <ScrollView style={{ backgroundColor: C.bg }} showsVerticalScrollIndicator={false}>
      <SectionHeader sup="✦ IA · Avril 2026" title="Destinations" accent="tendance" />

      <LiveTripSection />
      <HomeBudgetWidget />

      {/* Divider */}
      <View style={{ paddingHorizontal: 20, paddingBottom: 16, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <View style={{ flex: 1, height: 0.5, backgroundColor: C.border }} />
        <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, textTransform: 'uppercase', letterSpacing: 1.5 }}>
          Explorer le monde
        </Text>
        <View style={{ flex: 1, height: 0.5, backgroundColor: C.border }} />
      </View>

      {/* Month strip */}
      <ScrollView
        ref={stripRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 18, gap: 9 }}
        style={{ marginBottom: 0 }}
      >
        {MONTHS.map((m, i) => {
          const isCur = m.cur;
          const isSel = i === selMonth;
          return (
            <TouchableOpacity
              key={i}
              onPress={() => handleMonthClick(i)}
              style={{
                width: 68, borderRadius: 14,
                backgroundColor: isSel ? C.card2 : C.card,
                borderWidth: isCur ? 1.5 : 0.5,
                borderColor: isCur ? C.gold : isSel ? C.gold + '55' : C.border,
                paddingVertical: 10, paddingHorizontal: 4,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 18 }}>{m.emoji}</Text>
              <Text style={{
                fontFamily: F.sansBold, fontSize: 11, marginTop: 5,
                color: isCur ? C.gold : isSel ? C.text : C.muted,
              }}>{m.month}</Text>
              {isCur && <View style={{ width: 16, height: 2, backgroundColor: C.gold, borderRadius: 99, marginTop: 5 }} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Top 3 label */}
      <View style={{ paddingHorizontal: 20, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Top 3 — {monthData.month}
        </Text>
        <View style={{ flex: 1, height: 0.5, backgroundColor: C.border }} />
      </View>

      {/* Top 3 list */}
      <View style={{ paddingHorizontal: 20 }}>
        {monthData.top.map((dest, rank) => {
          const isSel = selDest?.code === dest.code;
          return (
            <View key={dest.code}>
              <TouchableOpacity
                onPress={() => handleDestClick(dest)}
                style={{
                  flexDirection: 'row', alignItems: 'center', gap: 14,
                  paddingVertical: 14,
                  borderBottomWidth: 0.5, borderBottomColor: C.border,
                }}
                activeOpacity={0.7}
              >
                {/* Rank */}
                <View style={{
                  width: 26, height: 26, borderRadius: 8,
                  backgroundColor: rank === 0 ? C.gold + '22' : C.card,
                  borderWidth: 0.5, borderColor: rank === 0 ? C.gold + '55' : C.border,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontFamily: F.sansBold, fontSize: 12, color: rank === 0 ? C.gold : C.muted }}>
                    #{rank + 1}
                  </Text>
                </View>
                <Text style={{ fontSize: 22 }}>{dest.flag}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: F.sansBold, fontSize: 14, color: C.text }}>{dest.country}</Text>
                  <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.muted, marginTop: 1 }}>{dest.reason}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontFamily: F.serif, fontSize: 18, color: rank === 0 ? C.gold : C.muted }}>
                    {dest.trend}%
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 2, marginTop: 4 }}>
                    {[0, 1, 2, 3, 4].map(s => (
                      <View key={s} style={{
                        width: 14, height: 2.5, borderRadius: 99,
                        backgroundColor: s < Math.round(dest.trend / 20) ? C.gold : C.border,
                      }} />
                    ))}
                  </View>
                </View>
                <Text style={{ color: isSel ? C.gold : C.dim, fontSize: 12 }}>{isSel ? '▼' : '▶'}</Text>
              </TouchableOpacity>

              {isSel && <DestinationCard d={dest} />}
            </View>
          );
        })}
      </View>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}
