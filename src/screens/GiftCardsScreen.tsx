import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { AppContext } from '../context/AppContext';

export default function GiftCardsScreen() {
  const { user, giftCards, isBusy, loadHomeData } = useContext(AppContext);
  const coins = user?.pointBalance ?? 0;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headline}>use peerks on brands</Text>
        <View style={styles.coinPill}>
          <Text style={styles.coinText}>{coins.toLocaleString('en-IN')} coins</Text>
        </View>
      </View>
      {isBusy && giftCards.length === 0 ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      ) : (
        <FlatList
          data={giftCards}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.list}
          refreshing={isBusy}
          onRefresh={loadHomeData}
          ListEmptyComponent={
            <Text style={styles.empty}>No gift cards yet. Pull to refresh.</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.provider}>{item.provider}</Text>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>₹{item.amount} · {item.pointsCost.toLocaleString('en-IN')} coins</Text>
              <Pressable
                style={styles.buy}
                onPress={() =>
                  Alert.alert(
                    'Redeem',
                    `Redemption flow not implemented yet. Cost: ${item.pointsCost} coins for ${item.name}.`,
                  )
                }
              >
                <Text style={styles.buyText}>Buy now</Text>
              </Pressable>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0a0a' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headline: { flex: 1, color: '#fff', fontSize: 15, fontWeight: '700', textTransform: 'lowercase' },
  coinPill: { backgroundColor: '#2b0568', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  coinText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#161616',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  provider: { color: '#888', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },
  name: { color: '#fff', fontSize: 18, fontWeight: '800', marginTop: 4 },
  meta: { color: '#bbb', marginTop: 8, fontSize: 14 },
  buy: {
    marginTop: 14,
    alignSelf: 'flex-start',
    backgroundColor: '#f7a800',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buyText: { color: '#111', fontWeight: '800' },
  empty: { color: '#888', textAlign: 'center', marginTop: 40 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
