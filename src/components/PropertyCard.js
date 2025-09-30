import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../theme/colors';
import { useFavorites } from '../context/FavoritesContext';

function formatPrice(n) {
  return `$${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

export default function PropertyCard({ item, onPress }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(item.id);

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
      <View style={{ width: '100%', height: 180, backgroundColor: '#eee' }}>
        <Image
          source={{ uri: item.image }}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
        <Pressable
          onPress={() => toggleFavorite(item.id)}
          style={{
            position: 'absolute',
            right: 12,
            top: 12,
            backgroundColor: 'rgba(255,255,255,0.9)',
            borderRadius: 20,
            padding: 6
          }}
        >
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={20} color={fav ? COLORS.primary : COLORS.text} />
        </Pressable>
      </View>

      <View style={{ padding: 12, gap: 6 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: COLORS.text }} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={{ color: COLORS.muted }}>{item.city} • {item.type}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Spec icon="bed-outline" label={`${item.beds} bd`} />
          <Spec icon="water-outline" label={`${item.baths} ba`} />
          <Spec icon="resize-outline" label={`${item.area} sqft`} />
        </View>
        <Text style={{ marginTop: 4, fontSize: 16, fontWeight: '700', color: COLORS.primary }}>
          {formatPrice(item.price)}
        </Text>
      </View>
    </Pressable>
  );
}

function Spec({ icon, label }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Ionicons name={icon} size={16} color={COLORS.muted} />
      <Text style={{ color: COLORS.muted }}>{label}</Text>
    </View>
  );
}