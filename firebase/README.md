# Accounts (Firebase)

The app's accounts use the free Spark plan of the Firebase project `ssb-practice-zp9dd`:

- **Authentication**: email and password only. Public sign-up is switched off, so only the owner can make accounts (console → Authentication → Users → Add user). A sign-up attempt gets `ADMIN_ONLY_OPERATION`.
- **Firestore** (Mumbai, `asia-south1`): one document per account, `progress/<user id>`, holding that person's saved data, gzip-compressed. `firestore.rules` lets each account read and write only its own document.

The web key in `js/account.js` is public by design: it names the project and opens nothing. The rules and the closed sign-up are what keep accounts private.

To change the rules, edit `firestore.rules`, then run from this folder:

    firebase deploy --only firestore:rules --project ssb-practice-zp9dd

Sign-up was switched off through the Identity Toolkit admin API (`client.permissions.disabledUserSignup: true`).
