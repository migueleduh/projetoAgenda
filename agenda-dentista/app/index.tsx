import React, { useState, useCallback, useContext } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { api } from '../lib/api'; // Chamando o nosso motoboy!
import { AuthContext } from '../contexts/AuthContext'; // A nossa antena de segurança
import ScreenWrapper from '@/wrappers/ScreenWreapper';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AgendamentoCard from '../components/AgendamentoCard';
import Header from '../components/Header';

// Isso aqui é TypeScript! Serve para a gente não errar o nome das colunas depois
export type Agendamento = {
  id:number;
  paciente_nome?: string;
  data_horario: string;
  dentista?: { nome: string }; // Vamos pedir pro Supabase trazer o nome do dentista junto!
  paciente?: { nome: string };
  paciente_fk?: number;
  dentista_fk?: number;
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
      const response = await api.get('/agendamento?select=*,dentista(nome),paciente(nome)&order=data_horario.asc');
      setAgendamentos(response.data);
      
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível carregar os agendamentos.');
      
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      buscarAgendamentos();
    }, [])
  );

  const deletarAgendamento = (id: number) => {
    Alert.alert(
      "Excluir Agendamento",
      "Tem certeza que deseja excluir este agendamento?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive",
          onPress: async () => {
            try {
              await api.delete(`/agendamento?id=eq.${id}`);
              setAgendamentos(prev => prev.filter(item => item.id !== id));
            } catch (error) {
              console.error(error);
              Alert.alert('Erro', 'Não foi possível excluir o agendamento.');
            }
          }
        }
      ]
    );
  };

  const handleEdit = (item: Agendamento) => {
    router.push({
      pathname: '/schedulingForm',
      params: { 
        id: item.id, 
        paciente_fk: item.paciente_fk, 
        dentista_fk: item.dentista_fk, 
        data_horario: item.data_horario 
      }
    });
  };

  const renderItem = ({ item }: { item: Agendamento }) => (
    <AgendamentoCard 
      item={item} 
      onDelete={deletarAgendamento} 
      onEdit={handleEdit} 
    />
  );

  return (
      <ScreenWrapper>
        <View style={styles.container}>
          <Header userName="Dra. Izabel" onLogout={signOut} />

          <TouchableOpacity 
            style={styles.newButtonCard} 
            onPress={() => router.push('/schedulingForm')}
          >
            <Ionicons name="add-circle-outline" size={24} color="#FFF" />
            <Text style={styles.newButtonText}>Novo Agendamento</Text>
          </TouchableOpacity>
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


const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 15,
    gap: 10
  },
  newButtonCard: {
    backgroundColor: '#2E64EA',
    padding: 15,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  newButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8
  }
});
