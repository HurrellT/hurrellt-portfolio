---
layout: ../../components/product/PolicyLayout.astro
projectSlug: watr
title: Watr — Privacy Policy
lang: en
description: How Watr for Android and Wear OS handles hydration data, Google sign-in, saved places, camera checks, subscriptions and account deletion.
---

# Watr privacy policy

Updated December 14, 2026

**Tomás Hurrell (HurrellT)** develops and operates Watr for Android and Wear OS (`com.watr.app`). For privacy questions, contact [hurrelltomas.dev@gmail.com](mailto:hurrelltomas.dev@gmail.com).

You can use Watr without an account. If you choose Google sign-in on Android, Watr backs up your data, including saved places, and sends your email to RevenueCat for subscription support. You can [delete your Watr account and associated data](/watr/delete-account) from the app or by email.

## 1. Hydration and reminders

Watr stores the data you enter to schedule breaks and show progress. This includes your daily goal, usual glass size and units, water amounts, schedule, selected days, wake-up preferences and alert modes. The app also saves your language, appearance, setup choices, last visit, reminder delivery times, pauses and pending breaks.

History includes timestamps, amounts, how you checked in, and completed, skipped or missed breaks. It may include a place name or the reason a reminder stayed silent. Watr keeps up to **1,000 recent history entries and 400 daily summaries** per profile. A daily total may include entries no longer visible individually.

## 2. Google sign-in and cloud sync

As a guest, Watr keeps your hydration profile on your device and any linked watch. You can separately choose to share water entries with Health Connect. Some services, including subscriptions and map requests, can still connect to the internet.

If you sign in with Google, Firebase Authentication creates or accesses your Watr account. It processes your Google identifiers, email, sign-in credentials and profile information Google provides, which may include your name and photo. Firebase assigns a user ID. It uses IP addresses and device or browser information for security and abuse prevention. [Firebase’s privacy information](https://firebase.google.com/support/privacy) describes how it retains logged authentication IP addresses for a few weeks.

**On first sign-in on a phone, Watr adds the guest profile to the account.** Cloud Firestore, hosted in the United States, stores the following under your Firebase user ID so you can restore and sync that profile.

- Hydration entries, check-in outcomes, daily summaries, goals and glass settings.
- Schedule and wake-up preferences, language and appearance.
- Saved place names, addresses, precise coordinates, radii and alert settings, including manually chosen pins.
- Record identifiers, timestamps and markers for edits, cleared history and deleted entries to reconcile changes between devices.

Watr queues offline changes locally and retries when connected. Each device controls its own permissions, active alarms and reminders, pauses, snoozes and alert delivery. The account backup excludes camera frames, live location readings and step samples.

Signing out returns you to a separate guest profile. A local copy of the signed-in profile can remain on that phone so you can resume when you sign back in. Signing out does not delete your data.

## 3. Wear OS and activity

A standalone watch can run reminders and record check-ins without signing in to Watr with Google. A linked watch and phone exchange routine settings, history, progress, alert status, check-ins and Pro access through Google Play services. This can add watch entries to a signed-in phone’s backup.

If you enable the walking check for a wake-up alarm, Watr may request physical activity permission to count steps during the check. A linked watch can receive progress. Watr does not track your activity throughout the day.

## 4. Location and maps

Places are optional. You can enter coordinates or select a pin without granting location permission. Android’s address search provider receives the text you submit. Map requests send the area you view, your IP address and request information to the [OpenStreetMap Foundation](https://osmfoundation.org/wiki/Privacy_Policy).

With permission, Watr uses precise location to save your current position as a place or decide whether a reminder should sound. **“Only in my places” uses background location even when the app is closed or not visible.** Watr asks for this access separately. Google Play services monitors saved boundaries and provides position checks. If Watr cannot confirm a recent, accurate match, a location-restricted reminder stays silent.

Watr does not keep a route history. Live checks stay out of account sync, but saved places and their coordinates sync when you sign in. You can delete places, turn off “Only in my places” and revoke location access in Android settings. Revoking permission alone leaves saved places intact.

## 5. Camera checks

If you grant permission and start camera verification, MediaPipe and ML Kit process live images on your phone to detect a container, a face and a drinking gesture. Watr discards the temporary frames and detection details after the check. It does not record or upload images or video, identify faces, create a biometric profile or access your microphone or photo library.

The result and time can appear in your history. The check cannot determine the liquid, whether you swallowed or how much you drank. You can enter amounts manually without camera access.

## 6. Android permissions and diagnostics

Notifications show reminders and actions. Exact alarms schedule alerts. A foreground service, vibration and a short wake lock can deliver an alert. Watr restores schedules after restarts and clock changes. You can change permissions in Android settings, which may limit the related features.

[ML Kit](https://developers.google.com/ml-kit/android-data-disclosure) and [MediaPipe](https://github.com/google-ai-edge/mediapipe#privacy-notice) may send Google app and device details, installation identifiers, configuration, performance and error reports to operate and improve their tools. See [Google’s Privacy Policy](https://policies.google.com/privacy).

## 7. Subscriptions and RevenueCat

Google Play handles payments. Watr does not receive full payment card details. RevenueCat checks purchases, provides plans and subscription analytics, restores Pro access and helps resolve support requests.

- **Guests.** RevenueCat can connect as soon as Watr starts, even before you buy anything. It uses a generated customer identifier.
- **Signed-in users.** Watr sends RevenueCat your Firebase user ID and Google email so we can find your subscription and help you recover access. RevenueCat may link your previous guest purchases to that account.
- **Purchase and technical data.** RevenueCat may process purchase tokens, transaction history, subscription status, device and app versions, locale, IP address and approximate country. Watr does not send RevenueCat your hydration records, saved coordinates or camera images.

See [RevenueCat’s Privacy Policy](https://www.revenuecat.com/privacy-policy). Watr has no advertising SDK. We do not sell personal data or use your email, hydration, camera or location data for marketing.

## 8. Storage, security and deletion

Watr uses app-private local storage without an extra Watr-managed encryption layer. Android app-data backup is disabled. Optional Watr account sync is separate. Network services use encrypted connections. Providers may process data outside your country, including in the United States.

Local preferences and places remain until changed or removed. Synced profile data stays in your account until replaced, cleared or deleted, subject to the history limits above.

- **History and places.** Clear history from Watr’s privacy screen or remove individual places in Places. Signed-in changes sync when connected.
- **Account.** Go to **Settings → Account and sync → Delete Watr account** and confirm with Google, or [request deletion without the app](/watr/delete-account). We verify ownership before acting on email requests.
- **After deletion.** Watr removes the Firebase sign-in account and synced profile contents and requests removal of your email from RevenueCat. A marker keyed to your former Firebase ID remains without automatic expiry to prevent older devices from restoring deleted data. It contains no hydration history or saved places.
- **Local copies.** Deleting in the app clears the active account profile on that phone. Other devices clear it when they receive the marker. Clear Watr storage on each phone and watch to remove remaining copies and guest data. Uninstalling alone does not delete an online account.
- **Billing records.** Account deletion does not automatically delete a RevenueCat customer record or cancel billing. Google Play and RevenueCat may retain identifiers and purchase records as long as needed for access restoration, fraud prevention, accounting and legal obligations. [Manage your Google Play subscriptions](https://play.google.com/store/account/subscriptions) separately.

## 9. Your rights and support

Email [hurrelltomas.dev@gmail.com](mailto:hurrelltomas.dev@gmail.com) to request access, corrections, a copy or deletion, including of remaining provider records. We may verify ownership. Do not send passwords, sign-in codes or card details. We keep correspondence only as needed to address your request and meet legal obligations. Google manages its own accounts and payment records.

Depending on your location, you may also be able to restrict processing, object, withdraw consent or complain to a data protection authority.

## 10. Health, children and this website

**Optional Health Connect sharing.** In supported Android builds, you can choose **Settings → Account and sync → Health Connect** and grant permission to write hydration. Sharing starts off and works without Google sign-in. While Watr is open, it writes the amount, time, time zone offset and record ID of new confirmed water entries, including entries synced to the active profile. Watr does not request permission to read Health Connect records or export older history. Other apps you authorize, such as Google Health, may read these entries and store their own copies.

Watr keeps a local record of the connection, entry IDs and times to prevent duplicates and process removals while connected. Undo and Clear history request removal of corresponding entries shared during the current connection. Stopping sharing, revoking permission, switching profiles or deleting your Watr account ends that connection. Copies already shared may remain. Use Health Connect settings to manage permissions and delete entries, and manage copies in other apps separately.

Watr is a habit tracker. It uses water amounts and goals you enter and provides no medical advice. It is not specifically directed at children. Please contact us with any child-related privacy concerns.

[Vercel](https://vercel.com/legal/privacy-policy) hosts these pages and may log IP addresses and browser or request details for delivery and security. This site does not receive your app history, saved places or camera frames. We will update this policy when our practices change and provide notice or request consent where required.
