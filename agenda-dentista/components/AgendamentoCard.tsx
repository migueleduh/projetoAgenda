import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type Agendamento = {
  id: number;
  paciente_nome?: string;
  data_horario: string;
  dentista?: { nome: string };
  paciente?: { nome: string };
  paciente_fk?: number;
  dentista_fk?: number;
};

type Props = {
  item: Agendamento;
  onEdit: (item: Agendamento) => void;
  onDelete: (id: number) => void;
};

export default function AgendamentoCard({ item, onEdit, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        {item.paciente && <Text style={styles.pacienteNome}>{item.paciente.nome}</Text>}
        <Text style={styles.dataHora}>{new Date(item.data_horario).toLocaleString('pt-BR')}</Text>
        {item.dentista && <Text style={styles.dentistaNome}>Dentista: {item.dentista.nome}</Text>}
      </View>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity 
          onPress={() => onEdit(item)} 
          style={{ padding: 10, marginRight: 5 }}>
          <Ionicons name="pencil-outline" size={24} color="#007BFF" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)} style={{ padding: 10 }}>
          <Ionicons name="trash-outline" size={24} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
