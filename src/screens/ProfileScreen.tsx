import React, { useContext } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Pressable } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function ProfileScreen() {
  const { user, loadHomeData, isBusy } = useContext(AppContext);

  if (!user) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.muted}>No profile loaded.</Text>
      </SafeAreaView>
    );
  }

  const initial = (user.name || 'U').charAt(0).toUpperCase();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        {user.college ? <Text style={styles.college}>{user.college}</Text> : null}
        <Text style={styles.balance}>{user.pointBalance.toLocaleString('en-IN')} peerks coins</Text>
      </View>
      <Pressable style={styles.btn} onPress={loadHomeData} disabled={isBusy}>
        <Text style={styles.btnText}>{isBusy ? 'Syncing…' : 'Refresh profile'}</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#090909' },
  muted: { color: '#888', padding: 24 },
  avatarWrap: { alignItems: 'center', paddingTop: 32, paddingHorizontal: 24 },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#2b0568',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 36, fontWeight: '800', color: '#fff' },
  name: { marginTop: 16, color: '#fff', fontSize: 22, fontWeight: '800' },
  email: { marginTop: 6, color: '#a1a1a1', fontSize: 14 },
  college: { marginTop: 8, color: '#d8d8d8', fontSize: 14 },
  balance: { marginTop: 20, color: '#f7a800', fontSize: 16, fontWeight: '700' },
  btn: {
    marginHorizontal: 24,
    marginTop: 32,
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '600' },
});
