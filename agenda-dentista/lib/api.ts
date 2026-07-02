import axios from 'axios';
import { supabase } from './supabase';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const api = axios.create({
  baseURL: `${supabaseUrl}/rest/v1`,
  headers: {
    apikey: supabaseAnonKey
  }
});

api.interceptors.request.use(async (config) => {
  // 1. Para o motoboy e pergunta pro Supabase: "Me dá a sessão atual aí!"
  const { data } = await supabase.auth.getSession();
  
  // 2. Tenta pegar o crachá (access_token) de dentro da sessão
  const token = data.session?.access_token;
  
  // 3. Se o crachá existir, enfia ele na mochila do motoboy na regra 'Authorization'
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  // 4. Libera o motoboy pra seguir viagem até o Supabase!
  return config;
});