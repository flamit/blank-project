import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../theme/colors';
import { useFavorites } from '../context/FavoritesContext';

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return iso;
  }
}

export default function HolidayCard({ item, onPress }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const id = item.id ?? item.date + '_' + (item.countryCode || '') + '_' + (item.name || '');
  const fav = isFavorite(id);

  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: COLORS.card,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: COLORS.border
      }}
    >
      <View style={{ padding: 12, gap: 6 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.text }} numberOfLines={2}>
            {item.name}
          </Text>
          <Pressable
            onPress={() => toggleFavorite({ ...item, id })}
            style={{
              backgroundColor: 'rgba(255,255,255,0.9)',
              borderRadius: 20,
              padding: 6
            }}
          >
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={20} color={fav ? COLORS.primary : COLORS.text} />
          </Pressable>
        </View>
        <Text style={{ color: COLORS.muted }}>{item.localName && item.localName !== item.name ? item.localName + ' • ' : ''}{item.countryCode}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons name="calendar" size={16} color={COLORS.muted} />
          <Text style={{ color: COLORS.muted }}>{formatDate(item.date)}</Text>
          {item.global ? <Badge>Global</Badge> : null}
        </View>
      </View>
    </Pressable>
  );
}

function Badge({ children }) {
  return (
    <View style={{ borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, backgroundColor: COLORS.bg }}>
      <Text style={{ color: COLORS.text }}>{children}</Text>
    </View>
  );
}