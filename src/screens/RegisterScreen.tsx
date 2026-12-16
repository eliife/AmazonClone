import React, { useEffect, useState } from 'react';
import {
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { clearAuthError, registerUser } from '../redux/slices/authSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { user, status, error } = useAppSelector(state => state.auth);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigation.goBack();
    }
  }, [user, navigation]);

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password || !confirm) {
      setLocalError('Tüm alanları doldurun.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Şifre en az 6 karakter olmalı.');
      return;
    }
    if (password !== confirm) {
      setLocalError('Şifreler eşleşmiyor.');
      return;
    }
    setLocalError(null);
    dispatch(registerUser({ name, email, password }));
  };

  const shownError = localError ?? error;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Hesap Oluştur</Text>

      <Text style={styles.label}>Ad soyad</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Adınız Soyadınız"
      />

      <Text style={styles.label}>E-posta</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="ornek@mail.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <Text style={styles.label}>Şifre</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="En az 6 karakter"
        secureTextEntry
        autoCapitalize="none"
      />

      <Text style={styles.label}>Şifre doğrulama</Text>
      <TextInput
        style={styles.input}
        value={confirm}
        onChangeText={setConfirm}
        placeholder="Şifreyi tekrar girin"
        secureTextEntry
        autoCapitalize="none"
      />

      {shownError ? <Text style={styles.error}>{shownError}</Text> : null}

      {status === 'loading' ? (
        <ActivityIndicator size="large" color="#FF9900" />
      ) : (
        <Button
          title="Hesap Oluştur"
          color="#FF9900"
          onPress={handleRegister}
        />
      )}

      <TouchableOpacity
        style={styles.link}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.linkText}>Zaten hesabınız var mı? Giriş yapın</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#131921', marginBottom: 16 },
  label: { color: '#131921', marginTop: 12, marginBottom: 4, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#9CA3AF',
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    color: '#131921',
  },
  error: { color: '#B12704', marginVertical: 12 },
  link: { marginTop: 20, alignItems: 'center' },
  linkText: { color: '#007185', fontSize: 15 },
});