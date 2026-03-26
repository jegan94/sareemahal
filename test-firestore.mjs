import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC-CRYWTknftTIgvDEnzeSOkScpz1r4oRM",
  authDomain: "sareemahal-26d5a.firebaseapp.com",
  projectId: "sareemahal-26d5a",
  storageBucket: "sareemahal-26d5a.firebasestorage.app",
  messagingSenderId: "488385985272",
  appId: "1:488385985272:web:b0942453e843d554b4d90d",
  measurementId: "G-MLX019FX22"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function testFetch() {
  try {
    console.log("Fetching categories...");
    const querySnapshot = await getDocs(collection(db, "categories"));
    if (querySnapshot.empty) {
      console.log("SUCCESS: Collection is empty. No documents found.");
    } else {
      console.log(`SUCCESS: Found ${querySnapshot.size} documents.`);
      querySnapshot.forEach((doc) => {
        console.log(`${doc.id} =>`, doc.data());
      });
    }
  } catch (error) {
    console.error("ERROR FETCHING DATA:", error.message);
  }
}

testFetch();
