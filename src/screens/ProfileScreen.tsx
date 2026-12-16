import React from 'react';
import {
  View,
  Text,
  Button,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { logoutUser } from '../redux/slices/authSlice';

export default function ProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const { user, initializing } = useAppSelector(state => state.auth);

  if (initializing) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF9900" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Hoş geldiniz</Text>
        <Text style={styles.info}>
          Hesabınıza giriş yapın veya yeni bir hesap oluşturun.
        </Text>
        <View style={styles.button}>
          <Button
            title="Giriş Yap"
            color="#FF9900"
            onPress={() => navigation.navigate('Login')}
          />
        </View>
        <View style={styles.button}>
          <Button
            title="Hesap Oluştur"
            color="#131921"
            onPress={() => navigation.navigate('Register')}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.center}>
      <Text style={styles.title}>{user.displayName || 'Kullanıcı'}</Text>
      <Text style={styles.info}>{user.email}</Text>
      <View style={styles.button}>
        <Button
          title="Çıkış Yap"
          color="#B12704"
          onPress={() => dispatch(logoutUser())}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#131921' },
  info: { marginTop: 8, color: '#6B7280', textAlign: 'center' },
  button: { marginTop: 16, width: '70%' },
});