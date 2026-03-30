import { createContext, useContext, useReducer, useEffect, useState } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  users: [],
  cart: [],
  orders: [],
  wishlist: [],
  reviews: {},
  toasts: [],
};

function reducer(state, action) {
  switch (action.type) {
    /* ── AUTH ── */
    case 'REGISTER': {
      const newUser = { ...action.payload, id: Date.now(), orderHistory: [] };
      const users = [...state.users, newUser];
      localStorage.setItem('shopUsers', JSON.stringify(users));
      return { ...state, users, user: newUser };
    }
    case 'LOGIN': {
      const found = state.users.find(u => u.email === action.payload.email && u.password === action.payload.password);
      if (!found) return { ...state, loginError: 'Invalid email or password.' };
      localStorage.setItem('shopCurrentUser', JSON.stringify(found));
      return { ...state, user: found, loginError: null };
    }
    case 'LOGOUT': {
      localStorage.removeItem('shopCurrentUser');
      return { ...state, user: null, cart: [] };
    }
    case 'UPDATE_PROFILE': {
      const updated = { ...state.user, ...action.payload };
      const users = state.users.map(u => u.id === updated.id ? updated : u);
      localStorage.setItem('shopUsers', JSON.stringify(users));
      localStorage.setItem('shopCurrentUser', JSON.stringify(updated));
      return { ...state, user: updated, users };
    }
    case 'CLEAR_LOGIN_ERROR': return { ...state, loginError: null };

    /* ── CART ── */
    case 'ADD_TO_CART': {
      const existing = state.cart.find(i => i.id === action.payload.id);
      let cart;
      if (existing) {
        cart = state.cart.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i);
      } else {
        cart = [...state.cart, { ...action.payload, qty: 1 }];
      }
      return { ...state, cart };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.id !== action.payload) };
    case 'UPDATE_QTY': {
      const { id, qty } = action.payload;
      if (qty < 1) return { ...state, cart: state.cart.filter(i => i.id !== id) };
      return { ...state, cart: state.cart.map(i => i.id === id ? { ...i, qty } : i) };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };

    /* ── WISHLIST ── */
    case 'TOGGLE_WISHLIST': {
      const inList = state.wishlist.some(i => i.id === action.payload.id);
      const wishlist = inList ? state.wishlist.filter(i => i.id !== action.payload.id) : [...state.wishlist, action.payload];
      return { ...state, wishlist };
    }

    /* ── ORDERS ── */
    case 'PLACE_ORDER': {
      const order = {
        ...action.payload,
        id: `ORD-${Date.now()}`,
        status: 'Processing',
        date: new Date().toISOString(),
        statusHistory: [{ status: 'Processing', time: new Date().toISOString() }],
      };
      const orders = [order, ...state.orders];
      const users = state.users.map(u => u.id === state.user.id
        ? { ...u, orderHistory: [order, ...(u.orderHistory || [])] }
        : u
      );
      localStorage.setItem('shopUsers', JSON.stringify(users));
      localStorage.setItem('shopOrders', JSON.stringify(orders));
      return { ...state, orders, users, cart: [] };
    }

    /* ── REVIEWS ── */
    case 'ADD_REVIEW': {
      const { productId, review } = action.payload;
      const existing = state.reviews[productId] || [];
      const reviews = { ...state.reviews, [productId]: [review, ...existing] };
      localStorage.setItem('shopReviews', JSON.stringify(reviews));
      return { ...state, reviews };
    }

    /* ── TOASTS ── */
    case 'ADD_TOAST': {
      const toast = { id: Date.now(), ...action.payload };
      return { ...state, toasts: [...state.toasts, toast] };
    }
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.payload) };

    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, () => {
    const users = JSON.parse(localStorage.getItem('shopUsers') || '[]');
    const user = JSON.parse(localStorage.getItem('shopCurrentUser') || 'null');
    const orders = JSON.parse(localStorage.getItem('shopOrders') || '[]');
    const reviews = JSON.parse(localStorage.getItem('shopReviews') || '{}');
    return { ...initialState, users, user, orders, reviews };
  });

  const toast = (msg, type = 'info') => {
    const id = Date.now();
    dispatch({ type: 'ADD_TOAST', payload: { message: msg, type, id } });
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', payload: id }), 3500);
  };

  return (
    <AppContext.Provider value={{ state, dispatch, toast }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
