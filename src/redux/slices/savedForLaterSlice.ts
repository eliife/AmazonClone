import {
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../../types/product';

export const SAVED_STORAGE_KEY = 'saved_for_later_v1';

type SavedState = {
  items: Product[];
  // Depolamadan yükleme bitmeden kaydetme yapılmasın diye kullanılır.
  hydrated: boolean;
};

const initialState: SavedState = {
  items: [],
  hydrated: false,
};

export const loadSavedForLater = createAsyncThunk(
  'savedForLater/load',
  async (): Promise<Product[]> => {
    try {
      const raw = await AsyncStorage.getItem(SAVED_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },
);

const savedForLaterSlice = createSlice({
  name: 'savedForLater',
  initialState,
  reducers: {
    saveForLater(state, action: PayloadAction<Product>) {
      if (!state.items.some(p => p.id === action.payload.id)) {
        state.items.unshift(action.payload);
      }
    },
    removeSaved(state, action: PayloadAction<number>) {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
    clearSaved(state) {
      state.items = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadSavedForLater.fulfilled, (state, action) => {
        // Yükleme sırasında eklenmiş ürünler kaybolmasın diye birleştir.
        const loaded = action.payload;
        const extra = state.items.filter(
          cur => !loaded.some(saved => saved.id === cur.id),
        );
        state.items = [...extra, ...loaded];
        state.hydrated = true;
      })
      .addCase(loadSavedForLater.rejected, state => {
        state.hydrated = true;
      });
  },
});

export const { saveForLater, removeSaved, clearSaved } =
  savedForLaterSlice.actions;
export default savedForLaterSlice.reducer;