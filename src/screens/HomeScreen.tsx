import React, { useContext, useEffect, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';
import { AppContext } from '../context/AppContext';

export default function HomeScreen() {
  const { user, isBusy, loadHomeData, giftCards } = useContext(AppContext);
  const displayName = user?.name || 'there';
  const userPointBalance = user?.pointBalance ?? 0;

  const stats = useMemo(
    () => [
      { label: 'balance', value: String(userPointBalance) },
      { label: 'peerks coins', value: userPointBalance.toLocaleString('en-IN') },
      { label: 'gems', value: '20' },
      { label: 'vouchers', value: '13' },
    ],
    [userPointBalance],
  );

  const fade = useSharedValue(0);
  const slide = useSharedValue(30);

  useEffect(() => {
    fade.value = withDelay(250, withTiming(1, { duration: 500 }));
    slide.value = withDelay(250, withTiming(0, { duration: 500 }));
  }, [fade, slide]);

  const animatedHeader = useAnimatedStyle(() => ({
    opacity: fade.value,
    transform: [{ translateY: slide.value }],
  }));

  return (
    <View style={styles.container}>
      {isBusy && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}
      <View style={styles.appBar}>
        <Text style={styles.appBarLogo}>peerks</Text>
        <Text style={styles.appBarIcon}>✈</Text>
      </View>
      <Animated.View style={[styles.header, animatedHeader]}>
        <Text style={styles.greetingTitle}>welcome, {displayName}</Text>
        <Text style={styles.greetingSubtitle}>welcome back to peerks{`\n`}we have great things planned for you</Text>
      </Animated.View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.shortcuts}>
          {['Challenge', 'Quest', 'Gift cards', 'Soon'].map((label, i) => (
            <View key={label} style={styles.shortcutChip}>
              <View style={styles.shortcutCircle} />
              <Text style={styles.shortcutLabel} numberOfLines={1}>
                {label}
              </Text>
              {i === 1 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Campus</Text>
                </View>
              ) : null}
              {i === 3 ? (
                <View style={[styles.badge, styles.badgeMuted]}>
                  <Text style={styles.badgeText}>SOON</Text>
                </View>
              ) : null}
            </View>
          ))}
        </View>

        <View style={styles.statsRow}>
          {stats.map((item) => (
            <View key={item.label} style={styles.statCard}>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {giftCards.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>gift cards</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productRow}>
              {giftCards.map((g) => (
                <View key={g._id} style={styles.giftMini}>
                  <Text style={styles.giftMiniProvider}>{g.provider}</Text>
                  <Text style={styles.giftMiniName} numberOfLines={2}>
                    {g.name}
                  </Text>
                  <Text style={styles.giftMiniCost}>{g.pointsCost.toLocaleString('en-IN')} coins</Text>
                </View>
              ))}
            </ScrollView>
          </>
        ) : null}

        <View style={styles.actionCard}>
          <View style={styles.profileBubble}>
            <Text style={styles.profileBubbleText}>{displayName.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.actionTextGroup}>
            <Text style={styles.actionTitle}>make your profile personalised</Text>
            <Text style={styles.actionSubtitle}>upload your profile picture now</Text>
            <Pressable style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>update my picture</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.sectionTitle}>new in store</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productRow}>
          <View style={[styles.productCard, styles.productCard1]} />
          <View style={[styles.productCard, styles.productCard2]} />
          <View style={[styles.productCard, styles.productCard3]} />
        </ScrollView>

        <Pressable style={styles.refresh} onPress={loadHomeData}>
          <Text style={styles.refreshText}>Refresh data</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#090909' },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
  },
  appBarLogo: { color: '#fff', fontSize: 20, fontWeight: '800', letterSpacing: 0.5 },
  appBarIcon: { color: '#fff', fontSize: 18 },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99,
  },
  header: { margin: 20 },
  greetingTitle: { color: '#fff', fontSize: 28, fontWeight: '800', textTransform: 'lowercase', fontFamily: 'Blacker-Regular' },
  greetingSubtitle: { marginTop: 6, color: '#d8d8d8', lineHeight: 22, fontSize: 13, textTransform: 'lowercase' },
  scrollContent: { paddingBottom: 32 },
  shortcuts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 8,
    paddingVertical: 8,
  },
  shortcutChip: { width: '22%', alignItems: 'center' },
  shortcutCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#2a2a2a',
    marginBottom: 6,
  },
  shortcutLabel: { color: '#ccc', fontSize: 10, fontWeight: '600', textAlign: 'center' },
  badge: {
    marginTop: 4,
    backgroundColor: '#2b0568',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeMuted: { backgroundColor: '#333' },
  badgeText: { color: '#fff', fontSize: 8, fontWeight: '700' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 20, marginTop: 16 },
  statCard: { width: '23%', backgroundColor: '#121212', borderRadius: 12, padding: 8, alignItems: 'center' },
  statValue: { color: '#fff', fontSize: 14, fontWeight: '800' },
  statLabel: { color: '#a1a1a1', fontSize: 10, textTransform: 'uppercase' },
  actionCard: { margin: 20, flexDirection: 'row', backgroundColor: '#2b0568', borderRadius: 16, padding: 16, alignItems: 'center' },
  profileBubble: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#f7a800', alignItems: 'center', justifyContent: 'center' },
  profileBubbleText: { color: '#fff', fontWeight: '800', fontSize: 24 },
  actionTextGroup: { flex: 1, marginLeft: 14 },
  actionTitle: { color: '#fff', fontWeight: '800', fontSize: 16, textTransform: 'lowercase' },
  actionSubtitle: { marginTop: 4, color: '#e4e4e4', fontSize: 11, textTransform: 'lowercase' },
  primaryButton: { marginTop: 12, backgroundColor: '#fff', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  primaryButtonText: { color: '#111', fontWeight: '800' },
  sectionTitle: { marginHorizontal: 20, marginTop: 18, color: '#fff', fontSize: 16, fontWeight: '700', textTransform: 'lowercase' },
  productRow: { paddingLeft: 20, marginTop: 8 },
  productCard: { width: 160, height: 120, borderRadius: 14, marginRight: 12 },
  productCard1: { backgroundColor: '#f6c1a4' },
  productCard2: { backgroundColor: '#f7d6f1' },
  productCard3: { backgroundColor: '#c1d8ff' },
  giftMini: {
    width: 140,
    marginRight: 12,
    backgroundColor: '#161616',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  giftMiniProvider: { color: '#888', fontSize: 10, textTransform: 'uppercase' },
  giftMiniName: { color: '#fff', fontWeight: '700', marginTop: 4, fontSize: 13, minHeight: 36 },
  giftMiniCost: { color: '#f7a800', marginTop: 8, fontSize: 12, fontWeight: '700' },
  refresh: { marginTop: 18, marginHorizontal: 20, borderColor: '#fff', borderWidth: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  refreshText: { color: '#fff' },
});
