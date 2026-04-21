import React from 'react';
import { Text, View } from 'react-native';
import { C, F } from '../tokens';

export default function SectionHeader({ sup, title, accent, sub }) {
  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16 }}>
      {sup && (
        <Text style={{
          fontFamily: F.sansBold,
          fontSize: 11,
          color: C.teal,
          letterSpacing: 1.8,
          marginBottom: 5,
          textTransform: 'uppercase',
        }}>{sup}</Text>
      )}
      <Text style={{
        fontFamily: F.serif,
        fontSize: 27,
        color: C.text,
        lineHeight: 33,
      }}>
        {title}
        {accent ? '\n' : ''}
        {accent && <Text style={{ color: C.gold }}>{accent}</Text>}
      </Text>
      {sub && (
        <Text style={{
          fontFamily: F.sans,
          fontSize: 12,
          color: C.muted,
          marginTop: 4,
        }}>{sub}</Text>
      )}
    </View>
  );
}
