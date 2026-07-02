import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { api } from '../lib/api'; // Chamando o nosso motoboy!
import { AuthContext } from '../contexts/AuthContext'; // A nossa antena de segurança
import ScreenWrapper from '@/wrappers/ScreenWreapper';
import { router } from 'expo-router';

// Isso aqui é TypeScript! Serve para a gente não errar o nome das colunas depois
type Agendamento = {
  id:number;
  paciente_nome: string;
  data_horario: string;
  dentista?: { nome: string }; // Vamos pedir pro Supabase trazer o nome do dentista junto!
  paciente?: { nome: string };
};

export default function AgendaScreen() {
  // Variável que vai guardar a lista (Array) de horários que vier do Banco
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  
  // Variável para mostrar a bolinha girando enquanto a carta não volta
  const [loading, setLoading] = useState(true);

  // Vamos pegar a função de logout (sair) lá da nossa Antena de segurança
  const { signOut } = useContext(AuthContext);

  // (A Etapa 2: função de buscar os dados vai entrar aqui!)
  const buscarAgendamentos = async () => {
    try {
      setLoading(true);
      const response = await api.get('/agendamento?select=*,dentista(nome),paciente(nome)');
      setAgendamentos(response.data);
      
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível carregar os agendamentos.');
      
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    buscarAgendamentos();
  }, []);

  const renderItem = ({ item }: { item: Agendamento }) => (
    <View style={styles.card}>
     
      {item.paciente && <Text style={styles.pacienteNome}>{item.paciente.nome}</Text>}
      
      <Text style={styles.dataHora}>{new Date(item.data_horario).toLocaleString('pt-BR')}</Text>
      
      {item.dentista && <Text style={styles.dentistaNome}>Dentista: {item.dentista.nome}</Text>}
    </View>
  );

  return (
     <ScreenWrapper>
        <View style={styles.container}>
        <View style={styles.header}>
           <Text style={styles.title}>Olá, Izabel</Text>
            
            {/* NOVO BOTÃO AQUI */}
            <TouchableOpacity onPress={() => router.push('/schedulingForm')}>
                <Text style={{ color: 'green', fontWeight: 'bold' }}>+ Novo</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={signOut}>
                <Text style={styles.logoutText}>Sair</Text>
            </TouchableOpacity>
        </View>
         { loading ? (
          <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={agendamentos}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 20 }}
            ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 50 }}>Nenhum agendamento encontrado.</Text>}
          />
        )}
    
        </View>
     </ScreenWrapper> 
  );
}

// Estilos básicos com Flexbox (Requisito 9)
const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#F5F5F5' 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    alignItems: 'center', 
    marginBottom: 20 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold' 
  },
  logoutText: { 
    color: 'red', 
    fontWeight: 'bold' 
  },
  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 3,
  },
  pacienteNome: { 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  dataHora: { 
    fontSize: 14, 
    color: '#666', 
    marginTop: 5 
  },
  dentistaNome: { 
    fontSize: 14, 
    fontStyle: 'italic', 
    color: '#444', 
    marginTop: 5 
  }

});
