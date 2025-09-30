import React, { useMemo } from 'react';
import { FlatList, SafeAreaView, Text, View } from 'react-native';
import COLORS from '../theme/colors';
import { useFavorites } from '../context/FavoritesContext';
import PROPERTIES from '../data/properties';
import PropertyCard from '../components/PropertyCard';

export default function FavoritesScreen({ navigation }) {
  const { favoriteIds } = useFavorites();

  const data = useMemo(() => {
    return PROPERTIES.filter(p => favoriteIds.has(p.id));
  }, [favoriteIds]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: '800', color: COLORS.text }}>Favorites</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        renderItem={({ item }) => (
          <PropertyCard
            item={item}
            onPress={() => navigation.navigate('Details', { item })}
          />
        )}
        ListEmptyComponent={
          <View style={{ padding: 24 }}>
            <Text style={{ color: COLORS.muted }}>No favorites yet. Tap the heart on a property to save it.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}