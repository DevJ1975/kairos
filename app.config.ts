import { ExpoConfig, ConfigContext } from 'expo/config';

// Google Sign-in needs an iOS URL scheme (the REVERSED_CLIENT_ID, e.g.
// com.googleusercontent.apps.XXXXXXXX). Until it is provided in .env the
// config plugin is skipped so `expo prebuild` / dev builds do not fail.
const googleIosUrlScheme = process.env.EXPO_PUBLIC_GOOGLE_IOS_URL_SCHEME;

const plugins: ExpoConfig['plugins'] = [
  'expo-dev-client',
  [
    'expo-build-properties',
    {
      ios: { deploymentTarget: '15.1' },
      android: { compileSdkVersion: 34, targetSdkVersion: 34 },
    },
  ],
];

if (googleIosUrlScheme) {
  plugins.push([
    '@react-native-google-signin/google-signin',
    { iosUrlScheme: googleIosUrlScheme },
  ]);
}

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Kairos',
  slug: 'kairos-production',
  version: '1.0.0',
  orientation: 'default',
  userInterfaceStyle: 'dark',
  plugins,
  extra: {
    firebaseApiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    firebaseAuthDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    firebaseProjectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    firebaseStorageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    firebaseMessagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    firebaseAppId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
    // Google OAuth client IDs (see FIREBASE_SETUP.md). Web client ID is required
    // for Firebase credential sign-in; iOS for the native iOS flow.
    googleWebClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    googleIosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    googleAndroidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    revenueCatKeyIos: process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_IOS,
    revenueCatKeyAndroid: process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID,
  },
  ios: {
    // NOTE: the registered Firebase iOS app uses bundle id `kairos`. This
    // reverse-DNS id is the App-Store-valid target; reconcile before an iOS
    // native build (see FIREBASE_SETUP.md → "iOS bundle id").
    bundleIdentifier: 'com.trainovate.kairos',
    supportsTablet: true,
  },
  android: {
    package: 'com.trainovate.kairos',
  },
});
