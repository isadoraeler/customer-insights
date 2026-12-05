import firebase from 'firebase';
import 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBv7_3rOGGXCBVXH3t0AF1s2uWuGxL8CPo',
  authDomain: 'customer-insights-789.firebaseapp.com',
  projectId: 'customer-insights-789',
  storageBucket: 'customer-insights-789.firebasestorage.app',
  messagingSenderId: '112732860049',
  appId: '1:112732860049:web:81954e31579f32f83b1930',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const authPersistenceReady = firebase
  .auth()
  .setPersistence(firebase.auth.Auth.Persistence.LOCAL)
  .then(() => ({ ok: true }))
  .catch((erro) => {
    console.log('Não foi possível configurar a persistência da sessão:', erro);
    return { ok: false };
  });

export default firebase;