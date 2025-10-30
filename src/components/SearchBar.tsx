import React from 'react';
import { TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../theme/colors';

export default function SearchBar({ value, onChangeText, placeholder = 'Search city, title, type...' }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        paddingHorizontal: 12,
        height: 44
      }}
    >
      <Ionicons name="search" size={18} color={COLORS.muted} />
      <TextInput
        style={{ flex: 1, color: COLORS.text }}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.muted}
        returnKeyType="search"
      />
    </View>
  );
}