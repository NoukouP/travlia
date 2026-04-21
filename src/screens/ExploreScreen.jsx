import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Svg, {
  Rect, Line, Path, Circle, Text as SvgText, G,
} from 'react-native-svg';
import { C, F } from '../tokens';
import { ACTIVITIES, MAP_PINS } from '../data';
import Pill from '../components/Pill';
import SectionHeader from '../components/SectionHeader';
import SubTabBar from '../components/SubTabBar';

const { width: SCREEN_W } = Dimensions.get('window');
const MAP_W = SCREEN_W - 40;
const MAP_H = MAP_W * (210 / 400);
const SCALE_X = MAP_W / 400;
const SCALE_Y = MAP_H / 210;

function WorldMapScreen() {
  const [tip, setTip] = useState(null);
  const colorFor = t => t === 'visited' ? C.gold : t === 'wishlist' ? C.teal : C.purple;

  return (
    <ScrollView style={{ backgroundColor: C.bg }} showsVerticalScrollIndicator={false}>
      <SectionHeader title="Carte du" accent="monde" sub="12 pays visités · 3 continents" />

      <View style={{ marginHorizontal: 20, borderRadius: 16, overflow: 'hidden', borderWidth: 0.5, borderColor: C.border, backgroundColor: '#080D1A' }}>
        <Svg width={MAP_W} height={MAP_H} viewBox="0 0 400 210">
          <Rect width="400" height="210" fill="#080D1A" />
          {/* Grid lines */}
          {[0, 52, 104, 156, 208].map(y => <Line key={`hy${y}`} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />)}
          {[0, 80, 160, 240, 320, 400].map(x => <Line key={`vx${x}`} x1={x} y1="0" x2={x} y2="210" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />)}
          <Line x1="0" y1="105" x2="400" y2="105" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="4,4" />

          {/* Continents */}
          <Path d="M42 55 L62 48 L90 44 L118 46 L135 56 L142 68 L145 82 L148 98 L140 110 L126 118 L118 126 L112 136 L118 146 L122 154 L114 158 L104 154 L96 144 L90 132 L78 124 L66 118 L56 108 L46 92 L38 72Z" fill="#112033" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
          <Path d="M142 38 L160 32 L174 34 L176 46 L168 52 L152 52 L140 48Z" fill="#112033" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
          <Path d="M126 152 L142 148 L158 152 L166 162 L170 178 L168 195 L160 206 L148 208 L136 200 L128 186 L122 170Z" fill="#112033" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
          <Path d="M185 72 L198 65 L218 63 L234 67 L238 76 L232 84 L222 88 L208 90 L194 87 L184 80Z" fill="#112033" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
          <Path d="M188 100 L208 96 L226 98 L234 108 L236 124 L234 142 L228 162 L216 174 L202 176 L190 166 L182 148 L180 128 L182 112Z" fill="#112033" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
          <Path d="M232 96 L252 92 L264 98 L266 110 L258 116 L240 116 L230 108Z" fill="#112033" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <Path d="M238 54 L280 44 L334 40 L368 46 L382 56 L380 68 L362 76 L334 80 L302 80 L270 78 L248 72Z" fill="#112033" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
          <Path d="M268 106 L286 100 L298 108 L300 124 L292 138 L278 144 L266 134 L260 118Z" fill="#112033" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <Path d="M296 108 L320 106 L336 116 L338 130 L324 134 L306 128 L296 118Z" fill="#112033" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <Path d="M298 68 L336 62 L368 68 L374 82 L360 90 L334 94 L306 92 L290 82Z" fill="#112033" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
          <Path d="M332 74 L340 70 L348 74 L346 82 L336 86 L328 82Z" fill={C.gold + '80'} stroke={C.gold} strokeWidth="0.8" />
          <Path d="M314 158 L348 154 L374 160 L380 176 L374 192 L356 198 L332 196 L314 184 L310 170Z" fill="#112033" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />

          {/* Visited highlights */}
          <Path d="M202 72 L212 69 L220 72 L220 79 L212 82 L202 80Z" fill={C.gold + '70'} stroke={C.gold} strokeWidth="0.6" />
          <Path d="M192 79 L200 76 L204 82 L198 87 L190 86Z" fill={C.gold + '70'} stroke={C.gold} strokeWidth="0.6" />
          <Path d="M214 79 L222 77 L226 83 L220 88 L212 87Z" fill={C.gold + '70'} stroke={C.gold} strokeWidth="0.6" />
          <Path d="M302 124 L316 120 L324 128 L318 136 L306 136Z" fill={C.gold + '70'} stroke={C.gold} strokeWidth="0.6" />
          {/* Planned */}
          <Path d="M186 106 L196 103 L200 110 L194 116 L184 114Z" fill={C.purple + '70'} stroke={C.purple} strokeWidth="0.6" />
          <Path d="M116 80 L126 77 L130 84 L124 90 L114 88Z" fill={C.purple + '70'} stroke={C.purple} strokeWidth="0.6" />
          {/* Wishlist */}
          <Path d="M193 66 L202 63 L206 69 L200 74 L191 72Z" fill={C.teal + '70'} stroke={C.teal} strokeWidth="0.6" />
          <Path d="M162 168 L170 165 L174 172 L168 178 L160 176Z" fill={C.teal + '70'} stroke={C.teal} strokeWidth="0.6" />
          <Path d="M336 168 L346 165 L350 172 L344 178 L334 176Z" fill={C.teal + '70'} stroke={C.teal} strokeWidth="0.6" />

          {/* Pins */}
          {MAP_PINS.map((p, i) => {
            const col = colorFor(p.type);
            const active = tip?.label === p.label;
            return (
              <G key={i} onPress={() => setTip(active ? null : p)}>
                <Circle cx={p.x} cy={p.y} r={10} fill={col + '15'} />
                <Circle cx={p.x} cy={p.y} r={4} fill={col} />
                <Circle cx={p.x} cy={p.y} r={6.5} fill="none" stroke={col} strokeWidth="0.7" opacity={0.6} />
                {active && (
                  <>
                    <Rect x={p.x - 28} y={p.y - 24} width={56} height={17} rx={4} fill={C.card2} stroke={col} strokeWidth="0.5" />
                    <SvgText x={p.x} y={p.y - 12} textAnchor="middle" fill={col} fontSize="8" fontWeight="700">{p.label}</SvgText>
                  </>
                )}
              </G>
            );
          })}
        </Svg>
      </View>

      {/* Legend */}
      <View style={{ marginHorizontal: 20, marginTop: 14, backgroundColor: C.card, borderRadius: 14, padding: 14, borderWidth: 0.5, borderColor: C.border }}>
        <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 }}>Légende</Text>
        <View style={{ flexDirection: 'row', gap: 18 }}>
          {[[C.gold, 'Visités', '12'], [C.teal, 'Souhaits', '3'], [C.purple, 'Planifiés', '2']].map(([col, lbl, cnt]) => (
            <View key={lbl} style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <View style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: col }} />
              <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.text }}>{lbl}</Text>
              <Text style={{ fontFamily: F.sansBold, fontSize: 11, color: col }}>{cnt}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Stats */}
      <View style={{ marginHorizontal: 20, marginTop: 14, flexDirection: 'row', gap: 10 }}>
        {[[C.gold, '12', 'Pays'], [C.teal, '3', 'Continents'], [C.purple, '28', 'Villes']].map(([col, val, lbl]) => (
          <View key={lbl} style={{ flex: 1, backgroundColor: C.card, borderRadius: 12, padding: 14, borderWidth: 0.5, borderColor: C.border, alignItems: 'center' }}>
            <Text style={{ fontFamily: F.serif, fontSize: 22, color: col }}>{val}</Text>
            <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, marginTop: 3 }}>{lbl}</Text>
          </View>
        ))}
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

function ActivitiesScreen() {
  const [filter, setFilter] = useState('Tout');
  const filtered = filter === 'Tout' ? ACTIVITIES : ACTIVITIES.filter(a => (filter === 'Gratuit') === a.free);

  return (
    <ScrollView style={{ backgroundColor: C.bg }} showsVerticalScrollIndicator={false}>
      <SectionHeader title="Activités &" accent="lieux" sub="10 expériences sélectionnées · Japon" />

      <View style={{ paddingHorizontal: 20, paddingBottom: 16, flexDirection: 'row', gap: 8 }}>
        {['Tout', 'Gratuit', 'Payant'].map(f => (
          <TouchableOpacity key={f} onPress={() => setFilter(f)} style={{
            paddingHorizontal: 18, paddingVertical: 7, borderRadius: 99,
            backgroundColor: filter === f ? C.gold : C.card,
            borderWidth: 0.5, borderColor: filter === f ? C.gold : C.border,
          }}>
            <Text style={{ fontFamily: filter === f ? F.sansBold : F.sans, fontSize: 12, color: filter === f ? C.bg : C.muted }}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ paddingHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {filtered.map((a, i) => (
          <View key={i} style={{
            width: '47%', backgroundColor: C.card, borderRadius: 14,
            borderWidth: 0.5, borderColor: C.border, padding: 14, gap: 9,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Text style={{ fontSize: 26 }}>{a.emoji}</Text>
              <Pill label={a.free ? 'Gratuit' : 'Payant'} color={a.free ? C.teal : C.gold} />
            </View>
            <Text style={{ fontFamily: F.sansBold, fontSize: 13, color: C.text, lineHeight: 17 }}>{a.name}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Text style={{ fontSize: 10, color: C.muted }}>📍</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted }}>{a.loc}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.dim }}>⏱ {a.dur}</Text>
              {a.price
                ? <Text style={{ fontFamily: F.sansBold, fontSize: 12, color: C.gold }}>{a.price}</Text>
                : <Text style={{ fontFamily: F.sansBold, fontSize: 10, color: C.teal }}>Gratuit</Text>
              }
            </View>
            <View style={{ flexDirection: 'row', gap: 2 }}>
              {[0, 1, 2, 3, 4].map(si => (
                <Text key={si} style={{ fontSize: 10, color: si < Math.floor(a.rating) ? C.gold : C.border }}>★</Text>
              ))}
              <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, marginLeft: 3 }}>{a.rating}</Text>
            </View>
          </View>
        ))}
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

export default function ExploreScreen() {
  const [sub, setSub] = useState('map');
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ paddingTop: 56 }}>
        <SubTabBar tabs={[['map', 'Carte monde'], ['activities', 'Activités']]} active={sub} onChange={setSub} />
      </View>
      <View style={{ flex: 1 }}>
        {sub === 'map' ? <WorldMapScreen /> : <ActivitiesScreen />}
      </View>
    </View>
  );
}
