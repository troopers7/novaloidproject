import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateCartItemQuantity, checkout } from '../redux/cartSlice';
import { updateProductQuantity } from '../redux/productsSlice';
import CartItem from '../components/CartItem';
import storageService from '../services/storageService';
import { validationUtils } from '../utils/validationUtils';

const generateId = () => `txn-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export const CartScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  const products = useSelector(state => state.products.items);

  const handleUpdateQuantity = (productId, quantity) => {
    dispatch(updateCartItemQuantity({ productId, quantity }));
  };

  const handleRemoveItem = (productId) => {
    dispatch(removeFromCart(productId));
    Alert.alert('Removed', 'Item removed from cart');
  };

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items before checkout');
      return;
    }

    Alert.alert(
      'Confirm Checkout',
      `Total Amount: ${validationUtils.formatCurrency(cart.total)}\n\nProceed with checkout?`,
      [
        { text: 'Cancel', onPress: () => {}, style: 'cancel' },
        {
          text: 'Proceed',
          onPress: async () => {
            // Update product quantities
            const updatedProducts = products.map(product => {
              const cartItem = cart.items.find(item => item.id === product.id);
              if (cartItem) {
                return {
                  ...product,
                  quantity: Math.max(0, product.quantity - cartItem.cartQuantity),
                };
              }
              return product;
            });

            // Save updated products
            await storageService.saveProducts(updatedProducts);

            // Create transaction
            const transaction = {
              id: generateId(),
              items: cart.items,
              total: cart.total,
              itemCount: cart.itemCount,
              timestamp: new Date().toISOString(),
            };

            // Save transaction
            await storageService.saveTransaction(transaction);

            // Dispatch checkout action
            dispatch(checkout());

            // Update product quantities in Redux
            cart.items.forEach(item => {
              dispatch(updateProductQuantity({
                productId: item.id,
                quantity: item.cartQuantity,
              }));
            });

            Alert.alert(
              'Success',
              `Checkout completed!\nTransaction ID: ${transaction.id.substr(0, 8)}...\nTotal: ${validationUtils.formatCurrency(transaction.total)}`,
              [
                {
                  text: 'View Receipt',
                  onPress: () => {
                    // Could navigate to receipt screen
                  },
                },
                { text: 'OK', onPress: () => {} },
              ]
            );
          },
        },
      ]
    );
  };

  if (cart.items.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Cart is Empty</Text>
          <Text style={styles.emptySubtext}>Add products to get started</Text>
          <TouchableOpacity
            style={styles.scanBtn}
            onPress={() => navigation.navigate('Scanner')}
          >
            <Text style={styles.scanBtnText}>Scan Products</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <Text style={styles.headerSubtitle}>{cart.itemCount} items</Text>
      </View>

      <FlatList
        data={cart.items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveItem}
          />
        )}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.footer}>
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>{validationUtils.formatCurrency(cart.total)}</Text>
        </View>

        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutBtnText}>Checkout</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.addMoreBtn}
          onPress={() => navigation.navigate('Scanner')}
        >
          <Text style={styles.addMoreBtnText}>Add More Items</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#999',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 200,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginBottom: 24,
  },
  scanBtn: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 6,
  },
  scanBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: '700',
    color: '#4CAF50',
  },
  checkoutBtn: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  checkoutBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  addMoreBtn: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  addMoreBtnText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default CartScreen;
