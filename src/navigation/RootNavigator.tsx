import React, { useContext } from 'react';
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { AppContext } from '../context/AppContext';
import OnboardingStep from '../screens/OnboardingStep';
import NameScreen from '../screens/NameScreen';
import DetailsScreen from '../screens/DetailsScreen';
import MainTabs from './MainTabs';

const Stack = createNativeStackNavigator();

const SplashOne = ({ navigation }: { navigation: any }) => (
  <OnboardingStep subtitle="PEERKS" title="NOT EVERYONE GETS IT" onContinue={() => navigation.navigate('Splash2')} buttonLabel="Continue" />
);

const SplashTwo = ({ navigation }: { navigation: any }) => {
  const { handleGoogleSignup } = useContext(AppContext);

  return (
    <OnboardingStep
      subtitle="PEERKS"
      title="By tapping 'Create account' or 'Sign in' you agree to our Terms. Learn how we process your data in our Privacy Policy and Cookies Policy."
      onContinue={() => navigation.navigate('Splash3')}
      buttonLabel="Continue"
      onGoogleSignIn={async () => {
        const success = await handleGoogleSignup();
        if (success) {
          navigation.replace('Home');
        }
      }}
    />
  );
};

const SplashThree = ({ navigation }: { navigation: any }) => (
  <OnboardingStep subtitle="WELCOME TO THE CLUB" title="live the moment. earn rewards." onContinue={() => navigation.navigate('Permissions')} />
);

const PermissionsScreen = ({ navigation }: { navigation: any }) => (
  <OnboardingStep
    subtitle="GRANT ACCESS"
    title="we need the following permissions to proceed"
    helper="push notification permission and location permission"
    onContinue={() => navigation.navigate('Name')}
  />
);

const NameScreenRoute = ({ navigation }: { navigation: any }) => {
  const { firstName, lastName, setFirstName, setLastName } = useContext(AppContext);

  return <NameScreen firstName={firstName} lastName={lastName} setFirstName={setFirstName} setLastName={setLastName} onContinue={() => navigation.navigate('Details')} />;
};

const DetailsScreenRoute = ({ navigation }: { navigation: any }) => {
  const { college, username, setCollege, setUsername, isBusy, handleGuestSignup } = useContext(AppContext);

  return (
    <DetailsScreen
      college={college}
      username={username}
      setCollege={setCollege}
      setUsername={setUsername}
      isBusy={isBusy}
      onSubmit={async () => {
        await handleGuestSignup();
        navigation.replace('Home');
      }}
    />
  );
};

const transitionOptions: NativeStackNavigationOptions = {
  animation: 'slide_from_right',
  headerShown: false,
};

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={transitionOptions}>
      <Stack.Screen name="Splash1" component={SplashOne} />
      <Stack.Screen name="Splash2" component={SplashTwo} />
      <Stack.Screen name="Splash3" component={SplashThree} />
      <Stack.Screen name="Permissions" component={PermissionsScreen} />
      <Stack.Screen name="Name" component={NameScreenRoute} />
      <Stack.Screen name="Details" component={DetailsScreenRoute} />
      <Stack.Screen name="Home" component={MainTabs} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
