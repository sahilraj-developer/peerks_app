import React from 'react';
import { View, Text, Pressable, StatusBar, StyleSheet, SafeAreaView } from 'react-native';

type OnboardingStepProps = {
  title: string;
  subtitle?: string;
  helper?: string;
  buttonLabel?: string;
  onContinue: () => void;
  onGoogleSignIn?: () => void;
  isDark?: boolean;
};

export default function OnboardingStep({ title, subtitle, helper, buttonLabel = 'Continue', onContinue, onGoogleSignIn, isDark = true }: OnboardingStepProps) {
  const bgStyle = isDark ? styles.darkContainer : styles.lightContainer;
  const textColor = isDark ? '#fff' : '#111';

  return (
    <SafeAreaView style={[styles.safeArea, bgStyle]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <Text style={[styles.subTitle, { color: textColor }]}>{subtitle}</Text>
        <Text style={[styles.title, { color: textColor }]}>{title}</Text>
        {helper ? <Text style={styles.helper}>{helper}</Text> : null}
        <Pressable style={styles.button} onPress={onContinue}>
          <Text style={styles.buttonText}>{buttonLabel}</Text>
        </Pressable>
        {onGoogleSignIn && (
          <Pressable style={styles.googleButton} onPress={onGoogleSignIn}>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  darkContainer: { flex: 1, backgroundColor: '#0b0b0b' },
  lightContainer: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: '800', marginVertical: 16, textTransform: 'lowercase' },
  subTitle: { fontSize: 13, letterSpacing: 1.8, textTransform: 'uppercase', color: '#a1a1a1' },
  helper: { marginTop: 10, fontSize: 14, color: '#cfcfcf' },
  button: { marginTop: 24, backgroundColor: '#fff', borderRadius: 24, paddingVertical: 14, alignItems: 'center' },
  buttonText: { color: '#000', fontWeight: '700' },
  googleButton: { marginTop: 12, backgroundColor: '#4285F4', borderRadius: 24, paddingVertical: 14, alignItems: 'center' },
  googleButtonText: { color: '#fff', fontWeight: '700' },
});
