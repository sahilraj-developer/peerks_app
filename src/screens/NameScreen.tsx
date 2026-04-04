import React from 'react';
import { Text, TextInput, Pressable, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

type NameScreenProps = {
  firstName: string;
  lastName: string;
  setFirstName: (value: string) => void;
  setLastName: (value: string) => void;
  onContinue: () => void;
};

export default function NameScreen({ firstName, lastName, setFirstName, setLastName, onContinue }: NameScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.label}>PEERKS APPLICATION</Text>
      <Text style={styles.title}>tell us your name</Text>
      <TextInput style={styles.input} placeholder="FIRST NAME" value={firstName} onChangeText={setFirstName} />
      <TextInput style={styles.input} placeholder="LAST NAME" value={lastName} onChangeText={setLastName} />
      <Pressable style={styles.submit} onPress={onContinue}>
        <Text style={styles.submitText}>Continue →</Text>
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
