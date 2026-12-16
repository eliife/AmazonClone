import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function SearchBar() {
  const [query, setQuery] = useState('');

  return (
    <View style={styles.box}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        placeholder="Amazon Klon'da Ara"
        placeholderTextColor="#6B7280"
        returnKeyType="search"
      />
      <Text style={styles.icon}>📷</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#9CA3AF',
    paddingHorizontal: 10,
    height: 42,
  },
  input: { flex: 1, fontSize: 15, color: '#131921', paddingVertical: 0, marginHorizontal: 8 },
  icon: { fontSize: 16 },
});