import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { C, F } from '../tokens';
import Pill from '../components/Pill';

function Toggle({ value, onChange }) {
  return (
    <Switch
      value={value}
      onValueChange={onChange}
      trackColor={{ false: C.border, true: C.teal }}
      thumbColor={C.text}
      style={{ transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }] }}
    />
  );
}

function Section({ title, children }) {
  return (
    <View style={{ marginBottom: 24 }}>
      <Text style={{ fontFamily: F.sans, fontSize: 10, color: C.muted, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10, paddingHorizontal: 20 }}>
        {title}
      </Text>
      <View style={{ backgroundColor: C.card, borderWidth: 0.5, borderColor: C.border, marginHorizontal: 20, borderRadius: 14, overflow: 'hidden' }}>
        {children}
      </View>
    </View>
  );
}

function Row({ icon, label, value, toggle, onToggle, sub, danger, isLast }) {
  return (
    <View style={{
      flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13,
      borderBottomWidth: isLast ? 0 : 0.5, borderBottomColor: C.border,
    }}>
      <View style={{
        width: 32, height: 32, borderRadius: 9,
        backgroundColor: danger ? C.coral + '22' : C.card2,
        alignItems: 'center', justifyContent: 'center',
      }}>
        <Text style={{ fontSize: 15 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: F.sans, fontSize: 13, color: danger ? C.coral : C.text }}>{label}</Text>
        {sub && <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.muted, marginTop: 1 }}>{sub}</Text>}
      </View>
      {toggle !== undefined
        ? <Toggle value={toggle} onChange={onToggle} />
        : value
          ? <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.muted }}>{value}</Text>
          : <Text style={{ color: danger ? C.coral : C.dim, fontSize: 12 }}>›</Text>
      }
    </View>
  );
}

export default function SettingsScreen({ onBack }) {
  const [notifications, setNotifications] = useState({ alertes: true, meteo: true, budget: true, defis: false, newsletter: false });
  const [privacy, setPrivacy] = useState({ localisation: true, analytics: false, partage: false });

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Header */}
      <View style={{ paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16, backgroundColor: C.surface, borderBottomWidth: 0.5, borderBottomColor: C.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <TouchableOpacity
            onPress={onBack}
            style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: C.card, borderWidth: 0.5, borderColor: C.border, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text style={{ color: C.muted, fontSize: 18 }}>‹</Text>
          </TouchableOpacity>
          <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.text }}>Paramètres</Text>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ paddingTop: 20 }}>
          {/* Profile card */}
          <View style={{
            marginHorizontal: 20, marginBottom: 24,
            backgroundColor: C.card2, borderRadius: 16, padding: 18,
            borderWidth: 0.5, borderColor: C.borderMed,
            flexDirection: 'row', alignItems: 'center', gap: 14,
          }}>
            <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 24 }}>🧭</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: F.sansBold, fontSize: 16, color: C.text }}>Alex Dumont</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.muted }}>alex.dumont@gmail.com</Text>
              <Pill label="✦ Aventurier" color={C.gold} />
            </View>
            <TouchableOpacity style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 99, borderWidth: 0.5, borderColor: C.gold + '55' }}>
              <Text style={{ fontFamily: F.sansBold, fontSize: 11, color: C.gold }}>Modifier</Text>
            </TouchableOpacity>
          </View>

          <Section title="Données personnelles">
            <Row icon="👤" label="Nom complet" value="Alex Dumont" />
            <Row icon="✉️" label="Email" value="alex.d@gmail.com" />
            <Row icon="📱" label="Téléphone" value="+33 6 12 34 56" />
            <Row icon="🌍" label="Nationalité" value="Française" />
            <Row icon="🛂" label="Passeport" value="Valide · 2029" isLast />
          </Section>

          <Section title="Préférences voyage">
            <Row icon="💰" label="Devise principale" value="EUR €" />
            <Row icon="🗣️" label="Langue" value="Français" />
            <Row icon="🏨" label="Style hébergement" value="Milieu de gamme" />
            <Row icon="✈️" label="Classe préférée" value="Économique" isLast />
          </Section>

          <Section title="Notifications">
            <Row icon="🚨" label="Alertes sécurité" sub="Dangers et zones à risque" toggle={notifications.alertes} onToggle={v => setNotifications(n => ({ ...n, alertes: v }))} />
            <Row icon="🌤️" label="Météo & conditions" sub="Prévisions à 24h" toggle={notifications.meteo} onToggle={v => setNotifications(n => ({ ...n, meteo: v }))} />
            <Row icon="💸" label="Alertes budget" sub="Dépassements et tendances" toggle={notifications.budget} onToggle={v => setNotifications(n => ({ ...n, budget: v }))} />
            <Row icon="🏆" label="Défis & XP" sub="Nouveaux défis disponibles" toggle={notifications.defis} onToggle={v => setNotifications(n => ({ ...n, defis: v }))} />
            <Row icon="📰" label="Newsletter Travlia" sub="Destinations & inspirations" toggle={notifications.newsletter} onToggle={v => setNotifications(n => ({ ...n, newsletter: v }))} isLast />
          </Section>

          <Section title="Confidentialité & données">
            <Row icon="📍" label="Localisation en temps réel" sub="Alertes contextuelles" toggle={privacy.localisation} onToggle={v => setPrivacy(p => ({ ...p, localisation: v }))} />
            <Row icon="📊" label="Analytics anonymes" sub="Améliorer Travlia IA" toggle={privacy.analytics} onToggle={v => setPrivacy(p => ({ ...p, analytics: v }))} />
            <Row icon="🤝" label="Partage communauté" sub="Vos avis visibles par d'autres" toggle={privacy.partage} onToggle={v => setPrivacy(p => ({ ...p, partage: v }))} />
            <Row icon="📥" label="Exporter mes données" sub="Format JSON · RGPD" isLast />
          </Section>

          <Section title="Sécurité">
            <Row icon="🔑" label="Changer le mot de passe" />
            <Row icon="🔐" label="Authentification à 2 facteurs" value="Activée" />
            <Row icon="📲" label="Appareils connectés" value="2 appareils" isLast />
          </Section>

          <Section title="Zone de danger">
            <Row icon="🚪" label="Se déconnecter" danger />
            <Row icon="🗑️" label="Supprimer mon compte" sub="Action irréversible" danger isLast />
          </Section>

          <View style={{ paddingHorizontal: 20, paddingBottom: 32, alignItems: 'center' }}>
            <Text style={{ fontFamily: F.sans, fontSize: 11, color: C.dim }}>
              Travlia v1.0.0 · Politique de confidentialité · CGU
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
