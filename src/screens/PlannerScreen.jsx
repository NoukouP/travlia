import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import { C, F } from '../tokens';
import { INIT_MSGS, QUICK_REPLIES, AI_RESPONSES, TODO_ITEMS, PRIORITY_CFG } from '../data';
import Pill from '../components/Pill';
import SectionHeader from '../components/SectionHeader';
import SubTabBar from '../components/SubTabBar';

function ChatScreen() {
  const [msgs, setMsgs] = useState(INIT_MSGS);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  const send = (text) => {
    const t = (text || input).trim();
    if (!t) return;
    setMsgs(m => [...m, { role: 'user', text: t }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const response = AI_RESPONSES[t] || "Bonne question ! Je compile les meilleures options pour vous... Voici mes recommandations personnalisées pour optimiser votre voyage.";
      setMsgs(m => [...m, { role: 'ai', text: response }]);
      setTyping(false);
    }, 1200);
  };

  useEffect(() => {
    setTimeout(() => {
      if (scrollRef.current) scrollRef.current.scrollToEnd({ animated: true });
    }, 100);
  }, [msgs, typing]);

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Header */}
      <View style={{ paddingHorizontal: 20, paddingVertical: 14, backgroundColor: C.surface, borderBottomWidth: 0.5, borderBottomColor: C.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 17, color: C.bg }}>✦</Text>
          </View>
          <View>
            <Text style={{ fontFamily: F.sansBold, fontSize: 15, color: C.text }}>Travlia IA</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <View style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: C.teal }} />
              <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.teal }}>En ligne · Japon · 12 jours</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {msgs.map((m, i) => (
          <View key={i} style={{ flexDirection: 'row', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', gap: 8 }}>
            {m.role === 'ai' && (
              <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>
                <Text style={{ fontSize: 12, color: C.bg }}>✦</Text>
              </View>
            )}
            <View style={{
              maxWidth: '76%', padding: 10,
              borderRadius: m.role === 'user' ? 16 : 16,
              borderTopRightRadius: m.role === 'user' ? 4 : 16,
              borderTopLeftRadius: m.role === 'user' ? 16 : 4,
              backgroundColor: m.role === 'user' ? 'rgba(232,169,77,0.15)' : C.card,
              borderWidth: 0.5, borderColor: m.role === 'user' ? C.gold + '44' : C.border,
            }}>
              <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.text, lineHeight: 21 }}>{m.text}</Text>
            </View>
          </View>
        ))}
        {typing && (
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-end' }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 12, color: C.bg }}>✦</Text>
            </View>
            <View style={{ backgroundColor: C.card, borderWidth: 0.5, borderColor: C.border, borderRadius: 16, borderTopLeftRadius: 4, padding: 12, flexDirection: 'row', gap: 5, alignItems: 'center' }}>
              {[0, 1, 2].map(j => (
                <View key={j} style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: C.teal }} />
              ))}
            </View>
          </View>
        )}
        <View style={{ height: 10 }} />
      </ScrollView>

      {/* Quick replies */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 0, gap: 7, paddingTop: 10 }}>
        {QUICK_REPLIES.map(q => (
          <TouchableOpacity key={q} onPress={() => send(q)} style={{
            paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99,
            backgroundColor: C.card, borderWidth: 0.5, borderColor: C.borderMed,
          }}>
            <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.muted }}>{q}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Input bar */}
      <View style={{ padding: 16, backgroundColor: C.surface, borderTopWidth: 0.5, borderTopColor: C.border, marginTop: 8 }}>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <TextInput
            value={input}
            onChangeText={setInput}
            onSubmitEditing={() => send()}
            placeholder="Demandez à Travlia IA..."
            placeholderTextColor="rgba(240,238,232,0.3)"
            style={{
              flex: 1, height: 44, borderRadius: 22, backgroundColor: C.card,
              borderWidth: 0.5, borderColor: C.border,
              paddingHorizontal: 16, fontFamily: F.sans, fontSize: 13, color: C.text,
            }}
          />
          <TouchableOpacity
            onPress={() => send()}
            style={{
              width: 44, height: 44, borderRadius: 22,
              backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Text style={{ color: C.bg, fontSize: 18 }}>→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function TodoScreen() {
  const [todos, setTodos] = useState(TODO_ITEMS);
  const toggle = id => setTodos(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const done = todos.filter(t => t.done).length;

  return (
    <ScrollView style={{ backgroundColor: C.bg }} showsVerticalScrollIndicator={false}>
      <SectionHeader sup="✦ Générée par IA" title="Check-list" accent="pré-départ" />

      {/* Progress card */}
      <View style={{ marginHorizontal: 20, marginBottom: 20, backgroundColor: C.card, borderRadius: 14, padding: 16, borderWidth: 0.5, borderColor: C.border }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.muted }}>Progression départ</Text>
          <Text style={{ fontFamily: F.sansBold, fontSize: 13, color: C.gold }}>{done} / {todos.length}</Text>
        </View>
        <View style={{ height: 5, backgroundColor: C.border, borderRadius: 99 }}>
          <View style={{ height: 5, width: `${(done / todos.length) * 100}%`, backgroundColor: C.gold, borderRadius: 99 }} />
        </View>
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          {Object.entries(PRIORITY_CFG).map(([p, color]) => {
            const count = todos.filter(t => t.priority === p && !t.done).length;
            return (
              <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <View style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: color }} />
                <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted }}>{count} {p}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={{ paddingHorizontal: 20, gap: 10 }}>
        {todos.map(item => (
          <TouchableOpacity key={item.id} onPress={() => toggle(item.id)} style={{
            backgroundColor: C.card, borderRadius: 14,
            borderWidth: 0.5, borderColor: item.done ? C.teal + '44' : C.border,
            padding: 14, flexDirection: 'row', gap: 14,
            opacity: item.done ? 0.65 : 1,
          }} activeOpacity={0.7}>
            <View style={{
              width: 22, height: 22, borderRadius: 7, marginTop: 1,
              borderWidth: 1.5, borderColor: item.done ? C.teal : C.borderMed,
              backgroundColor: item.done ? C.teal : 'transparent',
              alignItems: 'center', justifyContent: 'center',
            }}>
              {item.done && <Text style={{ color: C.bg, fontSize: 12 }}>✓</Text>}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{
                fontFamily: F.sansBold, fontSize: 14, color: C.text, marginBottom: 4,
                textDecorationLine: item.done ? 'line-through' : 'none',
              }}>{item.title}</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.muted, lineHeight: 19, marginBottom: 9 }}>
                {item.desc}
              </Text>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                <Pill label={item.priority} color={PRIORITY_CFG[item.priority]} />
                <Pill label={item.cat} color={C.dim} />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

export default function PlannerScreen() {
  const [sub, setSub] = useState('chat');
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ paddingTop: 56 }}>
        <SubTabBar tabs={[['chat', 'IA Planifier'], ['todo', 'Check-list']]} active={sub} onChange={setSub} />
      </View>
      <View style={{ flex: 1, overflow: 'hidden' }}>
        {sub === 'chat' ? <ChatScreen /> : <TodoScreen />}
      </View>
    </View>
  );
}
