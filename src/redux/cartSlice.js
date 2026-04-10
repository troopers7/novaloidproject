import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  total: 0,
  itemCount: 0,
  transactionHistory: [],
};

const generateId = () => `txn-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartItems: (state, action) => {
      state.items = action.payload;
      state.itemCount = action.payload.reduce((sum, item) => sum + item.cartQuantity, 0);
      state.total = action.payload.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);
    },
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);
      
      if (existingItem) {
        existingItem.cartQuantity += 1;
      } else {
        state.items.push({ ...product, cartQuantity: 1 });
      }
      
      state.itemCount = state.items.reduce((sum, item) => sum + item.cartQuantity, 0);
      state.total = state.items.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.itemCount = state.items.reduce((sum, item) => sum + item.cartQuantity, 0);
      state.total = state.items.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);
    },
    updateCartItemQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(i => i.id === productId);
      if (item) {
        item.cartQuantity = Math.max(1, quantity);
      }
      state.itemCount = state.items.reduce((sum, item) => sum + item.cartQuantity, 0);
      state.total = state.items.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
    },
    checkout: (state) => {
      const transaction = {
        id: generateId(),
        items: state.items,
        total: state.total,
        itemCount: state.itemCount,
        timestamp: new Date().toISOString(),
      };
      state.transactionHistory.push(transaction);
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
    },
    setTransactionHistory: (state, action) => {
      state.transactionHistory = action.payload;
    },
  },
});

export const {
  setCartItems,
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
  checkout,
  setTransactionHistory,
} = cartSlice.actions;

export default cartSlice.reducer;
