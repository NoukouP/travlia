import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useFonts } from 'expo-font';
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_700Bold,
} from '@expo-google-fonts/playfair-display';

import { C, F } from './src/tokens';
import HomeScreen from './src/screens/HomeScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import PlannerScreen from './src/screens/PlannerScreen';
import ChallengesScreen from './src/screens/ChallengesScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const NAV = [
  { id: 'home', lbl: 'Accueil', icon: '🏠', iconOff: '🏡' },
  { id: 'explore', lbl: 'Explorer', icon: '🧭', iconOff: '🔭' },
  { id: 'plan', lbl: 'Planifier', icon: '🗺️', iconOff: '📋' },
  { id: 'challenges', lbl: 'Défis', icon: '⭐', iconOff: '☆' },
  { id: 'profile', lbl: 'Profil', icon: '👤', iconOff: '👥' },
];

export default function App() {
  const [tab, setTab] = useState('home');

  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: C.gold, fontSize: 32 }}>✦</Text>
      </View>
    );
  }

  const renderScreen = () => {
    switch (tab) {
      case 'home': return <HomeScreen />;
      case 'explore': return <ExploreScreen />;
      case 'plan': return <PlannerScreen />;
      case 'challenges': return <ChallengesScreen />;
      case 'profile': return <ProfileScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
        <View style={{ flex: 1 }}>
          {renderScreen()}
        </View>

        {/* Bottom tab bar */}
        <View style={{
          backgroundColor: C.surface,
          borderTopWidth: 0.5,
          borderTopColor: C.border,
          flexDirection: 'row',
          paddingBottom: 8,
          paddingTop: 4,
        }}>
          {NAV.map(n => {
            const a = tab === n.id;
            return (
              <TouchableOpacity
                key={n.id}
                onPress={() => setTab(n.id)}
                style={{ flex: 1, alignItems: 'center', paddingVertical: 6, gap: 3 }}
                activeOpacity={0.7}
              >
                <Text style={{ fontSize: 20 }}>{a ? n.icon : n.iconOff}</Text>
                <Text style={{
                  fontFamily: a ? F.sansBold : F.sans,
                  fontSize: 9,
                  color: a ? C.gold : C.muted,
                }}>
                  {n.lbl}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </SafeAreaView>
    </View>
  );
}
