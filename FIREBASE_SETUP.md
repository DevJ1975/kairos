# Kairos — Firebase Setup Checklist

Project: **kairos-fcfdc** (project number `315100568889`).

The app code is fully wired for Email/Password, Google, and Phone auth + Firestore.
The steps below are **console / project operations** that must be done with your
Firebase credentials (they can't be done from the build sandbox). Use the Firebase
CLI where possible: `npx -y firebase-tools@latest login` then `... use kairos-fcfdc`.

## 1. Fill in `.env`

`.env` already contains the Firebase **web** config. Add the Google OAuth client IDs:

```
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=        # REQUIRED for Google sign-in (Firebase credential)
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=        # iOS native flow
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=    # Android native flow
EXPO_PUBLIC_GOOGLE_IOS_URL_SCHEME=       # Reversed iOS client ID (com.googleusercontent.apps.XXXX)
```

Find these in **Google Cloud Console → APIs & Services → Credentials** (OAuth 2.0
Client IDs) for project `kairos-fcfdc`, or under **Firebase Console → Authentication →
Sign-in method → Google → Web SDK configuration**.

> The iOS `GoogleService-Info.plist` you provided did **not** include
> `CLIENT_ID` / `REVERSED_CLIENT_ID`, so the iOS OAuth client may not be created yet.
> Enabling the Google provider (step 2) auto-generates the OAuth clients.

## 2. Enable Auth providers

**Firebase Console → Authentication → Sign-in method**, enable:

- **Email/Password**
- **Google** — set the support email; this auto-generates OAuth clients for your apps.
- **Phone** — requires the **Blaze** (pay-as-you-go) plan for live SMS. Add test
  numbers under Phone → "Phone numbers for testing" for development.

CLI alternative for Email/Password + Google (not Phone), via `firebase.json`:

```jsonc
{
  "auth": {
    "providers": {
      "emailPassword": true,
      "googleSignIn": { "supportEmail": "jay@trainovate.com" }
    }
  }
}
```

then `npx -y firebase-tools@latest deploy --only auth`.

## 3. Authorized domains

Add `localhost` (no protocol/port) to **Authentication → Settings → Authorized domains**
for local web/recaptcha testing.

## 4. Deploy Firestore rules & indexes

```
npx -y firebase-tools@latest deploy --only firestore:rules
npx -y firebase-tools@latest deploy --only firestore:indexes
```

> The rules in `firestore.rules` are a **reviewed prototype**: every path requires
> auth and access is scoped to the production owner/collaborators. Harden them
> (per-field validation, size limits) before a wide launch.

## 5. Google + Phone need a custom dev build

Google native sign-in and the reCAPTCHA phone flow do **not** run in Expo Go.

```
npx expo install expo-dev-client     # already in package.json
eas build --profile development --platform ios      # or android
```

Email/Password works in Expo Go (`npx expo start`).

## 6. iOS bundle identifier (before any iOS native build)

The registered Firebase iOS app uses bundle id `kairos`, but `app.config.ts` uses
`com.trainovate.kairos` (App-Store-valid reverse-DNS). Reconcile by **registering a new
iOS app** in Firebase under `com.trainovate.kairos` and using its `GoogleService-Info.plist`,
or change `app.config.ts` to match the existing registration.

## 7. Android SHA keys (Google sign-in on Android)

Add your debug/release **SHA-1 and SHA-256** fingerprints to the Android app in
Firebase Console → Project settings → Your apps, then re-download configs.
