import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, SafeAreaView, Text, View } from 'react-native';
import COLORS from '../theme/colors';

// Update this URL to point to wherever your backend server is running.
const API_BASE_URL = 'http://localhost:4000';

export default function TradeLogScreen() {
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadTrades = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/trades`);
      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }
      const data = await res.json();
      if (Array.isArray(data)) {
        setTrades(data);
      } else {
        setTrades([]);
      }
      setError(null);
    } catch (err) {
      console.error('Failed to load trades', err);
      setError('Unable to load trades. Check that your backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrades();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await loadTrades();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: '800', color: COLORS.text }}>Automated Trade Log</Text>
        <Text style={{ marginTop: 4, color: COLORS.muted, fontSize: 12 }}>
          Trades captured from your TradingView strategy webhooks.
        </Text>
      </View>

      {error && (
        <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
          <Text style={{ color: '#b91c1c', fontSize: 12 }}>{error}</Text>
        </View>
      )}

      {loading && trades.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="small" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={trades}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
          renderItem={({ item }) => <TradeRow trade={item} />}
          ListEmptyComponent={
            <View style={{ padding: 24 }}>
              <Text style={{ color: COLORS.muted }}>
                No trades have been recorded yet. Once your TradingView strategy sends webhooks to your backend,
                they will appear here.
              </Text>
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.primary}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

function TradeRow({ trade }) {
  const sideRaw = typeof trade.side === 'string' ? trade.side : '';
  const side = sideRaw ? sideRaw.toUpperCase() : '';
  const isBuy = side === 'BUY' || side === 'LONG';
  const isSell = side === 'SELL' || side === 'SHORT';
  const sideColor = isBuy ? '#059669' : isSell ? '#dc2626' : COLORS.text;

  return (
    <View
      style={{
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: COLORS.border
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
        <Text style={{ fontWeight: '700', color: COLORS.text }}>
          {trade.symbol || 'Unknown symbol'}
        </Text>
        {side ? (
          <Text style={{ fontWeight: '700', color: sideColor }}>
            {side}
          </Text>
        ) : null}
      </View>

      <View style={{ flexDirection: 'row', gap: 16, marginBottom: 4 }}>
        {trade.price != null && (
          <Text style={{ color: COLORS.text }}>Price: {Number(trade.price)}</Text>
        )}
        {trade.qty != null && (
          <Text style={{ color: COLORS.text }}>Qty: {Number(trade.qty)}</Text>
        )}
      </View>

      {trade.strategy && (
        <Text style={{ color: COLORS.muted, fontSize: 12 }}>
          Strategy: {trade.strategy}
        </Text>
      )}

      <Text style={{ color: COLORS.muted, fontSize: 12, marginTop: 2 }}>
        {formatTimestamp(trade.receivedAt || trade.createdAt)}
      </Text>
    </View>
  );
}

function formatTimestamp(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString();
}
