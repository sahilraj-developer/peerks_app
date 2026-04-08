import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen() {
  const [region, setRegion] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.logo}>peerks map</Text>
      </View>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        showsUserLocation={true}
      >
        <Marker coordinate={{ latitude: 37.78825, longitude: -122.4324 }} title="Treasure Marker" />
      </MapView>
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
  map: { flex: 1 },
  title: { fontSize: 22, fontWeight: '800', color: '#111', marginBottom: 10 },
  sub: { fontSize: 14, color: '#555', lineHeight: 22 },
});
