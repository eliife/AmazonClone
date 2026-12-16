import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Product } from '../../types/product';
import { getCategories, getProducts } from '../../services/productService';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type ProductState = {
  items: Product[];
  status: RequestStatus;
  error: string | null;
  categories: string[];
  categoriesStatus: RequestStatus;
  categoriesError: string | null;
};

const initialState: ProductState = {
  items: [],
  status: 'idle',
  error: null,
  categories: [],
  categoriesStatus: 'idle',
  categoriesError: null,
};

export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>('products/fetchProducts', async (_, { rejectWithValue }) => {
  try {
    return await getProducts();
  } catch (e) {
    return rejectWithValue(
      e instanceof Error ? e.message : 'Ürünler yüklenemedi',
    );
  }
});

export const fetchCategories = createAsyncThunk<
  string[],
  void,
  { rejectValue: string }
>('products/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    return await getCategories();
  } catch (e) {
    return rejectWithValue(
      e instanceof Error ? e.message : 'Kategoriler yüklenemedi',
    );
  }
});

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Ürünler yüklenemedi';
      })
      .addCase(fetchCategories.pending, state => {
        state.categoriesStatus = 'loading';
        state.categoriesError = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatus = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesStatus = 'failed';
        state.categoriesError = action.payload ?? 'Kategoriler yüklenemedi';
      });
  },
});

export default productSlice.reducer;