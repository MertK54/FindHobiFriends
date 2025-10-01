import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<any>();

  // Uygulama açıldığında token kontrolü
  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        navigation.navigate('Home');
      }
    };
    checkToken();
  }, []);

  const handleLogin = async () => {
    try {
      const response = await axios.post('https://5ab15de404be.ngrok-free.app/api/auth/login', { email, password });
      await AsyncStorage.setItem('token', response.data.token);
      Alert.alert('Giriş Başarılı', `Hoşgeldin ${response.data.displayName}`);
      navigation.navigate('Home');
    } catch (err: any) {
      Alert.alert('Hata', err.response?.data || 'Bir şeyler ters gitti');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Şifre" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />
      <Button title="Giriş Yap" onPress={handleLogin} />
        <Button
      title="Kayıt Ol"
      onPress={() => navigation.navigate('Register')}
    />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' }
});

export default LoginScreen;
