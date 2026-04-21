import React from 'react';
import { Text, View } from 'react-native';
import { C, F } from '../tokens';

export default function Pill({ label, color = C.teal }) {
  return (
    <View style={{
      alignSelf: 'flex-start',
      paddingHorizontal: 9,
      paddingVertical: 3,
      borderRadius: 99,
      backgroundColor: color + '1A',
      borderWidth: 0.5,
      borderColor: color + '44',
    }}>
      <Text style={{
        fontSize: 10,
        fontFamily: F.sansBold,
        letterSpacing: 0.3,
        color,
      }}>{label}</Text>
    </View>
  );
}
