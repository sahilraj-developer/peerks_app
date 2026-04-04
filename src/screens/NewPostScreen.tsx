import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { AppContext } from '../context/AppContext';

export default function NewPostScreen() {
  const { user } = useContext(AppContext);
  const [body, setBody] = useState('');

  const onShare = () => {
    const t = body.trim();
    if (!t) {
      Alert.alert('Empty post', 'Write something before sharing.');
      return;
    }
    Alert.alert('Shared (demo)', `Your post will be sent to the API when posts are wired up.\n\n${t.slice(0, 120)}${t.length > 120 ? '…' : ''}`);
    setBody('');
  };

  const initial = (user?.name || 'U').charAt(0).toUpperCase();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.topBar}>
          <Text style={styles.title}>New Post</Text>
          <Pressable style={styles.shareBtn} onPress={onShare}>
            <Text style={styles.shareText}>Share</Text>
          </Pressable>
        </View>
        <View style={styles.row}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <Text style={[styles.you, styles.youSpacing]}>You</Text>
        </View>
        <TextInput
          style={styles.input}
          placeholder="What's on your mind?"
          placeholderTextColor="#aaa"
          multiline
          value={body}
          onChangeText={setBody}
          textAlignVertical="top"
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  flex: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  title: { fontSize: 17, fontWeight: '700', color: '#111' },
  shareBtn: { backgroundColor: '#111', paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20 },
  shareText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16 },
  youSpacing: { marginLeft: 12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, fontWeight: '800', color: '#555' },
  you: { fontSize: 16, fontWeight: '700', color: '#111' },
  input: {
    flex: 1,
    marginHorizontal: 16,
    marginTop: 12,
    fontSize: 16,
    color: '#111',
    minHeight: 160,
  },
});
