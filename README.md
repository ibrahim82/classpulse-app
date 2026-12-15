# ClassPulse School — web app | نبض الصف

The ClassPulse School web app, published with GitHub Pages. Source and docs
live in the ClassPulse School repository; this repository only holds the
files the site serves.

- `index.html` product page and guided tour
- `app.html` teacher app: classes, UAE gradebook (Terms 1–3, Al Manhal CSV
  export), activity builder, reports. Work saves in the teacher's browser.
- `join.html` student page for live sessions

Cloud sync, teacher sign-in and live sessions turn on when `config.js` holds
the Firebase web config (free Spark plan). Live sessions then run through
Firestore, so they work here without a server. The security rules and setup
steps are in the ClassPulse School repository (`firestore.rules`, README).

Demo data only: every student and score shown is fictional.

Proprietary — all rights reserved. No permission is granted to use, copy,
modify or distribute this software without the prior written permission of
Ibrahem Nofal.
