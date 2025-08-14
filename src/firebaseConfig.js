import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyDClxKDQfp7IRv17mloN-ucBW0O4OL4Jy0',
  authDomain: 'blog-e4906.firebaseapp.com',
  databaseURL: 'https://blog-e4906-default-rtdb.firebaseio.com',
  projectId: 'blog-e4906',
  storageBucket: 'blog-e4906.firebasestorage.app',
  messagingSenderId: '675464462853',
  appId: '1:675464462853:web:633e9b6d8d2121b8a0126c',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

export const database = getDatabase(app)
export const auth = getAuth(app)
