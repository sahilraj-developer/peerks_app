import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function MapScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.logo}>peerks</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>Map & challenges</Text>
        <Text style={styles.sub}>Treasure markers and a challenges sheet will plug in here (e.g. react-native-maps).</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#e8e8e8' },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  logo: { fontSize: 18, fontWeight: '800', letterSpacing: 0.5 },
  body: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: '#111', marginBottom: 10 },
  sub: { fontSize: 14, color: '#555', lineHeight: 22 },
});
