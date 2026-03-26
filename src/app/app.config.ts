import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

import { routes } from './app.routes';

const firebaseConfig = {
  apiKey: "AIzaSyC-CRYWTknftTIgvDEnzeSOkScpz1r4oRM",
  authDomain: "sareemahal-26d5a.firebaseapp.com",
  projectId: "sareemahal-26d5a",
  storageBucket: "sareemahal-26d5a.firebasestorage.app",
  messagingSenderId: "488385985272",
  appId: "1:488385985272:web:b0942453e843d554b4d90d",
  measurementId: "G-MLX019FX22"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore())
  ]
};
