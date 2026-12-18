import {
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FAVORITES_STORAGE_KEY = 'favorites_v1';

export type FavoriteProduct = {
  id: number;
  title: string;
  price: number;
  category?: string;
  brand?: string;
  thumbnail?: string;
  image?: string;
  images?: string[];
};

type FavoritesState = {
  items: FavoriteProduct[];
  // Depolamadan yükleme bitmeden kaydetme yapılmasın diye kullanılır.
  hydrated: boolean;
};

const initialState: FavoritesState = {
  items: [],
  hydrated: false,
};

export const loadFavorites = createAsyncThunk(
  'favorites/load',
  async (): Promise<FavoriteProduct[]> => {
    try {
      const raw = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<FavoriteProduct>) {
      const index = state.items.findIndex(p => p.id === action.payload.id);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }
    },
    removeFavorite(state, action: PayloadAction<number>) {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
    clearFavorites(state) {
      state.items = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadFavorites.fulfilled, (state, action) => {
        // Yükleme sırasında eklenmiş favoriler varsa kaybolmasın diye birleştir.
        const loaded = action.payload;
        const extra = state.items.filter(
          cur => !loaded.some(saved => saved.id === cur.id),
        );
        state.items = [...loaded, ...extra];
        state.hydrated = true;
      })
      .addCase(loadFavorites.rejected, state => {
        state.hydrated = true;
      });
  },
});

export const { toggleFavorite, removeFavorite, clearFavorites } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;