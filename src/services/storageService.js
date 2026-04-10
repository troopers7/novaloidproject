import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const PRODUCTS_KEY = '@inventory_products';
const TRANSACTIONS_KEY = '@inventory_transactions';

// Platform detection
const isWeb = Platform.OS === 'web';

// Check if AsyncStorage is available
const isAsyncStorageAvailable = async () => {
  try {
    if (isWeb) return false;
    await AsyncStorage.getItem('test');
    return true;
  } catch (error) {
    console.warn('AsyncStorage not available:', error.message);
    return false;
  }
};

// Web storage wrapper
const webStorage = {
  async setItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.error('Web storage setItem error:', error);
      return false;
    }
  },

  async getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error('Web storage getItem error:', error);
      return null;
    }
  },

  async removeItem(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Web storage removeItem error:', error);
      return false;
    }
  }
};

// Mobile storage wrapper with availability check
const mobileStorage = {
  async setItem(key, value) {
    try {
      const available = await isAsyncStorageAvailable();
      if (!available) {
        console.warn('AsyncStorage not available, using fallback');
        return false;
      }
      await AsyncStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.error('Mobile storage setItem error:', error);
      return false;
    }
  },

  async getItem(key) {
    try {
      const available = await isAsyncStorageAvailable();
      if (!available) {
        console.warn('AsyncStorage not available, using fallback');
        return null;
      }
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error('Mobile storage getItem error:', error);
      return null;
    }
  },

  async removeItem(key) {
    try {
      const available = await isAsyncStorageAvailable();
      if (!available) {
        console.warn('AsyncStorage not available, using fallback');
        return false;
      }
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Mobile storage removeItem error:', error);
      return false;
    }
  }
};

// Choose storage method based on platform
const storage = isWeb ? webStorage : mobileStorage;

export const storageService = {
  // Products
  async saveProducts(products) {
    try {
      await storage.setItem(PRODUCTS_KEY, JSON.stringify(products));
      return true;
    } catch (error) {
      console.error('Error saving products:', error);
      return false;
    }
  },

  async getProducts() {
    try {
      const data = await storage.getItem(PRODUCTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting products:', error);
      return [];
    }
  },

  async clearProducts() {
    try {
      await storage.removeItem(PRODUCTS_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing products:', error);
      return false;
    }
  },

  // Transactions
  async saveTransaction(transaction) {
    try {
      const transactions = await this.getTransactions();
      transactions.push(transaction);
      await storage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
      return true;
    } catch (error) {
      console.error('Error saving transaction:', error);
      return false;
    }
  },

  async getTransactions() {
    try {
      const data = await storage.getItem(TRANSACTIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting transactions:', error);
      return [];
    }
  },

  async clearTransactions() {
    try {
      await storage.removeItem(TRANSACTIONS_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing transactions:', error);
      return false;
    }
  },
};

export default storageService;
