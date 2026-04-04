import React from 'react';
import { Text, TextInput, Pressable, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

type DetailsScreenProps = {
  college: string;
  username: string;
  setCollege: (value: string) => void;
  setUsername: (value: string) => void;
  onSubmit: () => void;
  isBusy: boolean;
};

export default function DetailsScreen({ college, username, setCollege, setUsername, onSubmit, isBusy }: DetailsScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.label}>PEERKS APPLICATION</Text>
      <Text style={styles.title}>Additional details</Text>
      <TextInput style={styles.input} placeholder="SELECT COLLEGE" value={college} onChangeText={setCollege} />
      <TextInput style={styles.input} placeholder="USERNAME" value={username} onChangeText={setUsername} />
      <Pressable style={styles.submit} onPress={onSubmit} disabled={isBusy}>
        <Text style={styles.submitText}>{isBusy ? 'Creating...' : 'Continue →'}</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24 },
  label: { color: '#8b8b8b', letterSpacing: 2, fontSize: 11 },
  title: { fontSize: 24, fontWeight: '800', marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 6, padding: 14, marginTop: 12, fontSize: 14, color: '#111' },
  submit: { marginTop: 20, backgroundColor: '#111', borderRadius: 6, paddingVertical: 12, alignItems: 'center' },
  submitText: { color: '#fff', fontWeight: '700' },
});
