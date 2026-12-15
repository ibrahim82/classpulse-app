// Settings for static hosting (GitHub Pages). On the ClassPulse server this
// file is replaced by values from its FIREBASE_CONFIG environment variable.
//
// To turn on cloud sync and live sessions, paste the four values from
// Firebase console > Project settings > Your apps > Web app > SDK setup and
// configuration. They are public by design (every visitor's browser needs
// them); the rules in firestore.rules protect the data. Leave them empty to
// save in each browser only.
window.CLASSPULSE_CONFIG = {
  firebase: {
    apiKey: "AIzaSyA9-rd7ZS-LOsyVPWVJT-yIxY4ayiQ0Hpg",
    authDomain: "newsapp-ce91a.firebaseapp.com",
    projectId: "newsapp-ce91a",
    appId: "1:597259312481:web:bb44b6f3aed982127ff920",
  },
  microsoftLogin: false,
};
