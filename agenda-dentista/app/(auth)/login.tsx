import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../../lib/supabase'; // Volta duas pastas para achar nossa configuração

export default function LoginScreen() {
    
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    // 1. Liga o carregamento visual (Requisito 8)
    setLoading(true);
    // 2. Tenta fazer login usando o sistema interno do Supabase
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    // 3. Se deu erro (ex: senha errada), exibe o Alerta (Requisito 8)
    if (error) {
      Alert.alert('Erro ao acessar', error.message);
    }
    
    // Detalhe brilhante: não precisamos redirecionar pro app aqui caso o login dê certo, 
    // porque o nosso segurança (o _layout.tsx) vai detectar a mudança lá na Nuvem e fará isso sozinho!
    // 4. Desliga o carregamento
    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agenda Odonto</Text>
      
        <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry // Essa tag esconde a senha com pontinhos
      />
      <TouchableOpacity 
        style={styles.button} 
        onPress={handleLogin}
        disabled={loading} // Trava o botão pra não clicar duas vezes
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.buttonText}>Entrar</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

// O Requisito 9 exige o uso formal do StyleSheet para organizar os estilos:
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa a tela toda (conceito de Flexbox)
    justifyContent: 'center', // Centraliza tudo no meio (verticalmente)
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: '#333',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDD'
  },
  button: {
    backgroundColor: '#0284c7', // Azul com cara de sistema clínico profissional
    padding: 15,
    borderRadius: 8,
    alignItems: 'center' // Isso é Flexbox! Centraliza o texto no meio do botão
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16
  }
});
