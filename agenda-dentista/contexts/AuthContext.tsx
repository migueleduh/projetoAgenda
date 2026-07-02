import { createContext, useState, useEffect, ReactNode } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

type AuthContextProps = {
    session: Session | null;
    isLoading: boolean;
    signOut: () => void;
}

export const AuthContext = createContext<AuthContextProps>({
    session: null,
    isLoading: true,
    signOut: () => {}
});


export function AuthProvider({ children }: { children: ReactNode }) {
  // 1. Criamos as variáveis "vivas" do React que vão guardar a sessão
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);


  
  // (O "cérebro" da lógica com Supabase vai entrar aqui na próxima etapa!)

    useEffect(() => {
    // 1. Busca a sessão salva no celular assim que o app abre
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsLoading(false); // Avisa que terminou de procurar a sessão
    });
    // 2. Fica de "olheiro". Se ocorrer login ou logout, atualiza o estado
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    // 3. Limpeza de memória (boas práticas do React)
    return () => subscription.unsubscribe();
  }, []); // <== Essa lista vazia significa que isso só roda 1 vez ao abrir o app

    async function signOut() {
      await supabase.auth.signOut();
    }


  // 2. Retornamos a Antena, transmitindo a session e o isLoading para os 'children' (telas do app)
  return (
    <AuthContext.Provider value={{ session, isLoading,signOut}}>
      {children}
    </AuthContext.Provider>
  );
}