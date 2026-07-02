import 'react-native-url-polyfill/auto'; // Necessário para o Supabase rodar no React Native
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL as string;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY as string;
// Aqui nós criamos o "cliente" que vai fazer as requisições
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage, // Olha o Requisito 3 sendo cumprido aqui!
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});