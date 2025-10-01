import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text } from 'react-native';
import axios from 'axios';

const RegisterScreen: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [displayName, setDisplayName] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleRegister = async (): Promise<void> => {
    try {
      const response = await axios.post('https://5ab15de404be.ngrok-free.app/api/auth/register', {
        email,
        displayName,
        password,
      });
      Alert.alert('Kayıt Başarılı', `Hoşgeldin ${response.data.displayName}`);
    } catch (err: any) {
      Alert.alert('Hata', err.response?.data || 'Bir şeyler ters gitti');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kayıt Ol</Text>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Kullanıcı Adı" style={styles.input} value={displayName} onChangeText={setDisplayName} />
      <TextInput placeholder="Şifre" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
      <Button title="Kayıt Ol" onPress={handleRegister} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' }
});

export default RegisterScreen;
