import React, { useMemo, useState } from 'react';
import { FlatList, SafeAreaView, Text, View } from 'react-native';
import COLORS from '../theme/colors';
import PROPERTIES from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import SearchBar from '../components/SearchBar';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [minBeds, setMinBeds] = useState(0);
  const [maxPrice, setMaxPrice] = useState(Infinity);

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROPERTIES.filter(p => {
      const matchesQuery =
        q.length === 0 ||
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q);
      const matchesBeds = p.beds >= minBeds;
      const matchesPrice = p.price <= maxPrice;
      return matchesQuery && matchesBeds && matchesPrice;
    });
  }, [query, minBeds, maxPrice]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: '800', color: COLORS.text }}>Discover Properties</Text>
        <View style={{ height: 12 }} />
        <SearchBar value={query} onChangeText={setQuery} />
        <View style={{ height: 12 }} />
        <FilterRow minBeds={minBeds} setMinBeds={setMinBeds} maxPrice={maxPrice} setMaxPrice={setMaxPrice} />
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
            <Text style={{ color: COLORS.muted }}>No properties match your filters.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function FilterRow({ minBeds, setMinBeds, maxPrice, setMaxPrice }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
      <MiniChip label={`Beds: ${minBeds}+`} onPress={() => setMinBeds((n) => (n >= 5 ? 0 : n + 1))} />
      <MiniChip
        label={maxPrice === Infinity ? 'Max: Any' : `Max: $${maxPrice / 1000}k`}
        onPress={() => {
          const steps = [Infinity, 300000, 500000, 800000];
          const i = steps.indexOf(maxPrice);
          const next = steps[(i + 1) % steps.length];
          setMaxPrice(next);
        }}
      />
      <MiniChip label="Reset" onPress={() => { setMinBeds(0); setMaxPrice(Infinity); setQuery(''); }} />
    </View>
  );
}

function MiniChip({ label, onPress }) {
  return (
    <View
      style={{
        borderRadius: 999,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: '#fff',
        overflow: 'hidden'
      }}
    >
      <Text
        onPress={onPress}
        style={{ paddingHorizontal: 12, paddingVertical: 8, color: COLORS.text }}
      >
        {label}
      </Text>
    </View>
  );
}