import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, SafeAreaView, Text, View } from 'react-native';
import COLORS from '../theme/colors';
import SearchBar from '../components/SearchBar';
import HolidayCard from '../components/HolidayCard';

const COUNTRIES = ['US', 'GB', 'CA', 'AU', 'DE'];

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('US');
  const [year, setYear] = useState(new Date().getFullYear());
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`https://date.nager.at/Api/v2/PublicHolidays/${year}/${country}`);
        const json = await res.json();
        // normalize items with id for favorites
        const withIds = (json || []).map(h => ({ ...h, id: h.date + '_' + country + '_' + h.name }));
        setHolidays(withIds);
      } catch (e) {
        setError('Failed to load holidays. Check your connection or try another country/year.');
        setHolidays([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [country, year]);

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return holidays.filter(h => {
      const matchesQuery =
        q.length === 0 ||
        h.name.toLowerCase().includes(q) ||
        (h.localName || '').toLowerCase().includes(q) ||
        (h.types || []).join(',').toLowerCase().includes(q);
      return matchesQuery;
    });
  }, [query, holidays]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: '800', color: COLORS.text }}>Discover Holidays</Text>
        <View style={{ height: 12 }} />
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search holiday name..." />
        <View style={{ height: 12 }} />
        <FilterRow country={country} setCountry={setCountry} year={year} setYear={setYear} onReset={() => { setQuery(''); }} />
      </View>

      {error ? (
        <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
          <Text style={{ color: 'red' }}>{error}</Text>
        </View>
      ) : null}

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        refreshing={loading}
        renderItem={({ item }) => (
          <HolidayCard
            item={item}
            onPress={() => navigation.navigate('Details', { item })}
          />
        )}
        ListEmptyComponent={
          <View style={{ padding: 24 }}>
            <Text style={{ color: COLORS.muted }}>{loading ? 'Loading...' : 'No holidays match your filters.'}</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function FilterRow({ country, setCountry, year, setYear, onReset }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <MiniChip
        label={`Country: ${country}`}
        onPress={() => {
          const i = COUNTRIES.indexOf(country);
          const next = COUNTRIES[(i + 1) % COUNTRIES.length];
          setCountry(next);
        }}
      />
      <MiniChip
        label={`Year: ${year}`}
        onPress={() => {
          const options = [new Date().getFullYear(), new Date().getFullYear() + 1, new Date().getFullYear() - 1];
          const i = options.indexOf(year);
          const next = options[(i + 1) % options.length];
          setYear(next);
        }}
      />
      <MiniChip label="Reset" onPress={() => { setCountry('US'); setYear(new Date().getFullYear()); onReset(); }} />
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