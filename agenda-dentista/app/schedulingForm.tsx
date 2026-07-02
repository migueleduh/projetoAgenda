
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import ScreenWrapper from '@/wrappers/ScreenWreapper';
import CustomButton from '../components/CustomButton';
import { api } from '../lib/api';

export default function SchedulingForm() {
  const params = useLocalSearchParams();
  const isEditing = !!params.id;

  const [pacienteId, setPacienteId] = useState(params.paciente_fk ? String(params.paciente_fk) : '');
  const [dentistaId, setDentistaId] = useState(params.dentista_fk ? String(params.dentista_fk) : '');
  const [dataHorario, setDataHorario] = useState(params.data_horario ? String(params.data_horario) : '');

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!pacienteId || !dentistaId || !dataHorario) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      setLoading(true);

      const payload = {
        paciente_fk: parseInt(pacienteId, 10),
        dentista_fk: parseInt(dentistaId, 10),
        data_horario: dataHorario
      };

      if (isEditing) {
        await api.patch(`/agendamento?id=eq.${params.id}`, payload);
        Alert.alert('Sucesso', 'Agendamento atualizado com sucesso!');
      } else {
        await api.post('/agendamento', payload);
        Alert.alert('Sucesso', 'Agendamento criado com sucesso!');
      }

      router.back();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.response?.data?.details || error.message || 'Erro desconhecido';
      console.error("Erro completo:", error.response?.data || error);
      Alert.alert('Erro', `Não foi possível salvar o agendamento.\n\nDetalhes: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>{isEditing ? 'Editar Agendamento' : 'Novo Agendamento'}</Text>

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

        <CustomButton
          title={isEditing ? 'Atualizar Agendamento' : 'Salvar Agendamento'}
          onPress={handleSave}
          loading={loading}
          type="primary"
        />

        <CustomButton
          title="Cancelar e Voltar"
          onPress={() => router.back()}
          type="secondary"
          style={{ marginTop: 5 }}
        />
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
  }
});
