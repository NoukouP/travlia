import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { C, F } from '../tokens';

export default function SubTabBar({ tabs, active, onChange }) {
  return (
    <View style={{
      flexDirection: 'row',
      backgroundColor: C.surface,
      borderBottomWidth: 0.5,
      borderBottomColor: C.border,
    }}>
      {tabs.map(([id, lbl]) => (
        <TouchableOpacity
          key={id}
          onPress={() => onChange(id)}
          style={{
            flex: 1,
            paddingVertical: 13,
            alignItems: 'center',
            borderBottomWidth: 2,
            borderBottomColor: active === id ? C.gold : 'transparent',
          }}
        >
          <Text style={{
            fontFamily: active === id ? F.sansBold : F.sans,
            fontSize: 13,
            color: active === id ? C.gold : C.muted,
          }}>{lbl}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
