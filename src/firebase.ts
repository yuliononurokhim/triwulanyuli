import { getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDH9Aw6hAqIsykbvwyXMlmCqIu4ZSSUTGM',
  authDomain: 'triwulanyuli-eab97.firebaseapp.com',
  projectId: 'triwulanyuli-eab97',
  storageBucket: 'triwulanyuli-eab97.firebasestorage.app',
  messagingSenderId: '55180658790',
  appId: '1:55180658790:web:3a3edef1b34bbc6768c5a7'
};

export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const firebaseConfigError: string | null = null;

export interface TeacherRecord {
  id: string;
  nama: string;
  tingkatKelas: string;
  namaKelas: string;
  username: string;
  password: string;
  niy?: string;
}

export interface AppSettings {
  activeTriwulan: 'T1' | 'T2' | 'T3' | 'T4';
  tempatRaport: string;
  tanggalRaport: string;
  kepalaSekolahNama: string;
  kepalaSekolahNiy: string;
  guruKelasNama: string;
  guruKelasNiy: string;
}