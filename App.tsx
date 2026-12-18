import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';
import { store } from './src/redux/store';
import { setCart } from './src/redux/slices/cartSlice';
import { setUser } from './src/redux/slices/authSlice';
import { loadFavorites } from './src/redux/slices/favoritesSlice';
import { loadSavedForLater } from './src/redux/slices/savedForLaterSlice';
import { loadCart, saveCart } from './src/services/cartStorage';
import { auth } from './src/services/firebase';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  useEffect(() => {
    let unsubscribe: () => void = () => {};

    loadCart()
      .then(items => {
        store.dispatch(setCart(items));

        let lastItems = store.getState().cart.items;
        unsubscribe = store.subscribe(() => {
          const currentItems = store.getState().cart.items;
          if (currentItems !== lastItems) {
            lastItems = currentItems;
            saveCart(currentItems);
          }
        });
      })
      .catch(e => console.warn('[cart] başlatma hatası:', e));

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    store.dispatch(loadFavorites());
    store.dispatch(loadSavedForLater());
  }, []);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, firebaseUser => {
      store.dispatch(
        setUser(
          firebaseUser
            ? {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                displayName: firebaseUser.displayName,
              }
            : null,
        ),
      );
    });

    return () => unsubscribeAuth();
  }, []);

  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}