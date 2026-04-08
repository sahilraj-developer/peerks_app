import React, { useCallback, useEffect, useState } from 'react';
import { Alert, StatusBar, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { enableScreens } from 'react-native-screens';
import axios from 'axios';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import RootNavigator from './src/navigation/RootNavigator';
import AppContextProvider from './src/context/AppContext';
import type { GiftCardDto } from './src/context/AppContext';
import { API_BASE } from './src/config/api';

enableScreens();

GoogleSignin.configure({
  webClientId: 'fd9f29df-309b-4418-8144-f99422d4b10c',
});

type UserProfile = {
  id: string;
  name: string;
  email: string;
  pointBalance: number;
  college?: string;
};

export default function App() {
  const [isBusy, setIsBusy] = useState(false);
  const [token, setToken] = useState('');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [college, setCollege] = useState('');
  const [username, setUsername] = useState('');
  const [giftCards, setGiftCards] = useState<GiftCardDto[]>([]);

  const loadHomeData = useCallback(async () => {
    if (!token) return;
    setIsBusy(true);
    try {
      const [profileRes, giftRes] = await Promise.all([
        axios.get(`${API_BASE}/auth/me`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_BASE}/giftcards`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      setUser(profileRes.data.user);
      const list = giftRes.data;
      setGiftCards(Array.isArray(list) ? list : []);
    } catch (error: any) {
      Alert.alert('Sync failed', error.response?.data?.message || error.message);
    } finally {
      setIsBusy(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      loadHomeData();
    }
  }, [token, loadHomeData]);

  const handleGuestSignup = async () => {
    if (!username.trim()) {
      Alert.alert('Missing username', 'Please add a username to continue.');
      return;
    }

    setIsBusy(true);
    try {
      const response = await axios.post(`${API_BASE}/auth/guest`, {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        college: college.trim(),
        username: username.trim(),
      });

      setToken(response.data.token);
      setUser(response.data.user);
    } catch (error: any) {
      Alert.alert('Sign in failed', error.response?.data?.message || error.message);
    } finally {
      setIsBusy(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsBusy(true);
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo: any = await GoogleSignin.signIn();
      const idToken = userInfo.idToken || userInfo?.data?.idToken;

      const response = await axios.post(`${API_BASE}/auth/google`, { idToken });

      setToken(response.data.token);
      setUser(response.data.user);
      return true;
    } catch (error: any) {
      Alert.alert('Google Sign in failed', error.response?.data?.message || error.message);
      return false;
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <AppContextProvider
      value={{
        token,
        setToken,
        isBusy,
        setIsBusy,
        user,
        setUser,
        firstName,
        setFirstName,
        lastName,
        setLastName,
        college,
        setCollege,
        username,
        setUsername,
        handleGuestSignup,
        handleGoogleSignup,
        loadHomeData,
        giftCards,
        setGiftCards,
      }}
    >
      <View style={styles.appContainer}>
        <StatusBar barStyle="light-content" translucent={true} backgroundColor="transparent" />
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </View>
    </AppContextProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: { flex: 1, backgroundColor: '#090909' },
});
