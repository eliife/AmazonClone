import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function splitAmount(amount: number): { whole: string; cents: string } {
  const [whole, cents] = amount.toFixed(2).split('.');
  return { whole: whole.replace(/\B(?=(\d{3})+(?!\d))/g, ','), cents };
}

export function formatMoney(amount: number): string {
  const { whole, cents } = splitAmount(amount);
  return `$${whole}.${cents}`;
}

type Props = {
  amount: number;
  size?: number;
  color?: string;
};

export default function PriceText({ amount, size = 22, color = '#131921' }: Props) {
  const { whole, cents } = splitAmount(amount);
  const small = Math.round(size * 0.5);

  return (
    <View style={styles.row}>
      <Text style={[styles.small, { fontSize: small, color }]}>$</Text>
      <Text style={{ fontSize: size, color, fontWeight: '500' }}>{whole}</Text>
      <Text style={[styles.small, { fontSize: small, color }]}>{cents}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  small: { marginTop: 3 },
});