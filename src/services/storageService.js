import AsyncStorage from '@react-native-async-storage/async-storage';

const PRODUCTS_KEY = '@inventory_products';
const TRANSACTIONS_KEY = '@inventory_transactions';

export const storageService = {
  // Products
  async saveProducts(products) {
    try {
      await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
      return true;
    } catch (error) {
      console.error('Error saving products:', error);
      return false;
    }
  },

  async getProducts() {
    try {
      const data = await AsyncStorage.getItem(PRODUCTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting products:', error);
      return [];
    }
  },

  async clearProducts() {
    try {
      await AsyncStorage.removeItem(PRODUCTS_KEY);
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
      await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
      return true;
    } catch (error) {
      console.error('Error saving transaction:', error);
      return false;
    }
  },

  async getTransactions() {
    try {
      const data = await AsyncStorage.getItem(TRANSACTIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting transactions:', error);
      return [];
    }
  },

  async clearTransactions() {
    try {
      await AsyncStorage.removeItem(TRANSACTIONS_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing transactions:', error);
      return false;
    }
  },
};

export default storageService;
