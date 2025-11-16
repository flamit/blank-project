import React from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../theme/colors';
import { useFavorites } from '../context/FavoritesContext';

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return iso;
  }
}

export default function DetailsScreen({ route }) {
  const { item } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();
  const id = item.id ?? item.date + '_' + (item.countryCode || '') + '_' + (item.name || '');
  const fav = isFavorite(id);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={{ paddingHorizontal: 16, paddingTop: 16, gap: 8 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: COLORS.text }}>{item.name}</Text>
            <View
              style={{
                backgroundColor: 'rgba(255,255,255,0.9)',
                borderRadius: 24,
                padding: 8
              }}
            >
              <Ionicons
                name={fav ? 'heart' : 'heart-outline'}
                size={22}
                color={fav ? COLORS.primary : COLORS.text}
                onPress={() => toggleFavorite({ ...item, id })}
              />
            </View>
          </View>

          {item.localName && item.localName !== item.name ? (
            <Text style={{ color: COLORS.muted }}>{item.localName}</Text>
          ) : null}

          <View style={{ flexDirection: 'row', gap: 16, marginTop: 10, alignItems: 'center' }}>
            <Ionicons name="calendar" size={18} color={COLORS.muted} />
            <Text style={{ color: COLORS.text }}>{formatDate(item.date)}</Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <Badge>{item.countryCode}</Badge>
            {item.global ? <Badge>Global</Badge> : null}
            {item.fixed ? <Badge>Fixed Date</Badge> : <Badge>Variable Date</Badge>}
            {(item.types || []).map(t => (<Badge key={t}>{t}</Badge>))}
          </View>

          {item.counties && item.counties.length ? (
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: '700', color: COLORS.text }}>Counties / Regions</Text>
              <Text style={{ color: COLORS.muted }}>{item.counties.join(', ')}</Text>
            </View>
          ) : null}

          {item.launchYear ? (
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: '700', color: COLORS.text }}>Launch Year</Text>
              <Text style={{ color: COLORS.muted }}>{item.launchYear}</Text>
            </View>
          ) : null}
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