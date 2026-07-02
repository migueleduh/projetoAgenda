
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import ScreenWrapper from '@/wrappers/ScreenWreapper';
import { api } from '../lib/api';

export default function SchedulingForm() {
  const [pacienteId, setPacienteId] = useState('');
  const [dentistaId, setDentistaId] = useState('');
  const [dataHorario, setDataHorario] = useState('');

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!pacienteId || !dentistaId || !dataHorario) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      setLoading(true);
      
      const payload = {
        paciente_id: parseInt(pacienteId, 10),
        dentista_id: parseInt(dentistaId, 10),
        data_horario: dataHorario
      };

      await api.post('/agendamento', payload);
      Alert.alert('Sucesso', 'Agendamento criado com sucesso!');
      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar o agendamento.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Novo Agendamento</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>ID do Paciente:</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 1"
            keyboardType="numeric"
            value={pacienteId}
            onChangeText={setPacienteId}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>ID do Dentista:</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 2"
            keyboardType="numeric"
            value={dentistaId}
            onChangeText={setDentistaId}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Data e Horário:</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 2024-10-15T14:30:00"
            value={dataHorario}
            onChangeText={setDataHorario}
          />
        </View>

        <TouchableOpacity 
          style={styles.saveButton} 
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.saveButtonText}>Salvar Agendamento</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>Cancelar e Voltar</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  inputContainer: { marginBottom: 15 },
  label: { fontSize: 16, marginBottom: 5, color: '#333' },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#28A745',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 5,
  },
  backButtonText: {
    color: '#007BFF',
    fontSize: 16,
  }
});
