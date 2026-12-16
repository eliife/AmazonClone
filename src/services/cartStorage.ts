import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem } from '../types/cart';

const CART_KEY = 'cart_items';

export async function loadCart(): Promise<CartItem[]> {
  try {
    const json = await AsyncStorage.getItem(CART_KEY);
    return json ? (JSON.parse(json) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export async function saveCart(items: CartItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // Kaydedilemezse sepet yine de bellekte çalışmaya devam eder
  }
}