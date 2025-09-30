import React from 'react';
import { Image, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../theme/colors';
import { useFavorites } from '../context/FavoritesContext';

function formatPrice(n) {
  return `$${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

export default function DetailsScreen({ route }) {
  const { item } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(item.id);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={{ width: '100%', height: 280, backgroundColor: '#eee' }}>
          <Image source={{ uri: item.image }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
          <View
            style={{
              position: 'absolute',
              right: 16,
              top: 16,
              backgroundColor: 'rgba(255,255,255,0.9)',
              borderRadius: 24,
              padding: 8
            }}
          >
            <Ionicons
              name={fav ? 'heart' : 'heart-outline'}
              size={22}
              color={fav ? COLORS.primary : COLORS.text}
              onPress={() => toggleFavorite(item.id)}
            />
          </View>
        </View>

        <View style={{ paddingHorizontal: 16, paddingTop: 16, gap: 8 }}>
          <Text style={{ fontSize: 22, fontWeight: '800', color: COLORS.text }}>{item.title}</Text>
          <Text style={{ color: COLORS.muted }}>{item.address}</Text>
          <Text style={{ fontSize: 20, fontWeight: '800', color: COLORS.primary, marginTop: 6 }}>
            {formatPrice(item.price)}
          </Text>

          <View style={{ flexDirection: 'row', gap: 16, marginTop: 10 }}>
            <Badge>{item.beds} bd</Badge>
            <Badge>{item.baths} ba</Badge>
            <Badge>{item.area} sqft</Badge>
            <Badge>{item.type}</Badge>
          </View>

          <Text style={{ marginTop: 16, lineHeight: 20, color: COLORS.text }}>
            {item.description}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Badge({ children }) {
  return (
    <View style={{ borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: COLORS.bg }}>
      <Text style={{ color: COLORS.text }}>{children}</Text>
    </View>
  );
}