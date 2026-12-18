import { configureStore } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import productReducer from './slices/productSlice';
import cartReducer from './slices/cartSlice';
import authReducer from './slices/authSlice';
import favoritesReducer, {
  FAVORITES_STORAGE_KEY,
} from './slices/favoritesSlice';
import savedForLaterReducer, {
  SAVED_STORAGE_KEY,
} from './slices/savedForLaterSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
    favorites: favoritesReducer,
    savedForLater: savedForLaterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Favoriler ve "sonrası için sakla" listesi değiştiğinde cihaza kaydet.
// Yükleme bitmeden (hydrated olmadan) kaydetme yapılmaz.
let lastSavedFavorites = store.getState().favorites.items;
let lastSavedLater = store.getState().savedForLater.items;

store.subscribe(() => {
  const state = store.getState();

  const favorites = state.favorites;
  if (favorites.hydrated && favorites.items !== lastSavedFavorites) {
    lastSavedFavorites = favorites.items;
    AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(favorites.items),
    ).catch(() => {});
  }

  const saved = state.savedForLater;
  if (saved.hydrated && saved.items !== lastSavedLater) {
    lastSavedLater = saved.items;
    AsyncStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(saved.items)).catch(
      () => {},
    );
  }
});