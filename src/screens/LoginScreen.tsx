import React, { useEffect, useState } from 'react';
import {
  View,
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
import { clearAuthError, loginUser } from '../redux/slices/authSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { user, status, error } = useAppSelector(state => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      navigation.goBack();
    }
  }, [user, navigation]);

  const handleLogin = () => {
    if (!email.trim() || !password) {
      setLocalError('E-posta ve şifre alanlarını doldurun.');
      return;
    }
    setLocalError(null);
    dispatch(loginUser({ email, password }));
  };

  const shownError = localError ?? error;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Giriş Yap</Text>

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
        placeholder="Şifreniz"
        secureTextEntry
        autoCapitalize="none"
      />

      {shownError ? <Text style={styles.error}>{shownError}</Text> : null}

      {status === 'loading' ? (
        <ActivityIndicator size="large" color="#FF9900" />
      ) : (
        <Button title="Giriş Yap" color="#FF9900" onPress={handleLogin} />
      )}

      <TouchableOpacity
        style={styles.link}
        onPress={() => navigation.replace('Register')}
      >
        <Text style={styles.linkText}>Hesabınız yok mu? Hesap oluşturun</Text>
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