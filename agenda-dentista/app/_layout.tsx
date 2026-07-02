import { Slot, useRouter, useSegments } from 'expo-router';
import { useEffect, useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AuthProvider, AuthContext } from '../contexts/AuthContext';

function InitialLayout() {
  // Pega os dados da nossa Nuvem
  const { session, isLoading } = useContext(AuthContext);
  const segments = useSegments(); 
  const router = useRouter(); 

  useEffect(() => {
    if (isLoading) return; // Se ainda está buscando no AsyncStorage, espera.

    // Vamos agrupar as telas públicas (tipo login) numa pasta chamada '(auth)'
    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      // Secretária sem crachá tentando entrar na agenda: manda pro Login!
      router.replace('/(auth)/login');
    } else if (session && inAuthGroup) {
      // Secretária logada tentando acessar a tela de Login de novo: manda pra Agenda!
      router.replace('/');
    }
  }, [session, isLoading, segments]);

  // Enquanto busca a sessão, mostra a bolinha de carregamento (Requisito 8)
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Se a segurança passou, o <Slot /> exibe a tela real (index ou login)
  return <Slot />;
}


export default function RootLayout() {
  return (
    <AuthProvider>
      <InitialLayout /> 
    </AuthProvider>
  );
}