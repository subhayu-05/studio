import { initializeApp, getApps } from 'firebase/app';

const firebaseConfig = {
  "projectId": "careercompass-ai-v49kv",
  "appId": "1:307921005550:web:c975ab6b00d13fa4ecbcff",
  "storageBucket": "careercompass-ai-v49kv.firebasestorage.app",
  "apiKey": "AIzaSyDKLNUVZlxV4LIOwcAuHgduhxD1RPmoueQ",
  "authDomain": "careercompass-ai-v49kv.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "307921005550"
};

let firebaseApp;
if (!getApps().length) {
  firebaseApp = initializeApp(firebaseConfig);
}

export { firebaseApp };
