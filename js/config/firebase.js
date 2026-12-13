// Konfigurasi Firebase untuk BarakahKu (Project: berkahku-d6dea)

window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBr5XTYJ8uE2QjRyXf7rL_PxHXNPQdOQHA',
  authDomain: 'berkahku-d6dea.firebaseapp.com',
  projectId: 'berkahku-d6dea',
  storageBucket: 'berkahku-d6dea.firebasestorage.app',
  messagingSenderId: '676984516291',
  appId: '1:676984516291:web:7ea133a2d7c317b3dabc76',
  measurementId: 'G-BMGPELS38D'
};

window.isFirebaseConfigured = function () {
  const cfg = window.FIREBASE_CONFIG;
  return Boolean(cfg && cfg.apiKey && cfg.apiKey !== 'YOUR_API_KEY' && cfg.projectId !== 'YOUR_PROJECT_ID');
};
