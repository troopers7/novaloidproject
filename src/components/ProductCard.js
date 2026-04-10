import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { validationUtils } from '../utils/validationUtils';

export const ProductCard = ({ product, onAddToCart, onDelete }) => {
  const handleAddToCart = () => {
    if (product.quantity <= 0) {
      Alert.alert('Out of Stock', 'This product is currently out of stock.');
      return;
    }
    onAddToCart(product);
  };

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.barcode}>Barcode: {product.barcode}</Text>
        <View style={styles.details}>
          <Text style={styles.price}>{validationUtils.formatCurrency(product.price)}</Text>
          <Text style={[styles.quantity, { color: product.quantity > 0 ? '#4CAF50' : '#ff6b6b' }]}>
            Stock: {product.quantity}
          </Text>
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={handleAddToCart}
          style={[styles.actionBtn, product.quantity <= 0 && styles.disabledBtn]}
          disabled={product.quantity <= 0}
        >
          <Text style={styles.actionBtnText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onDelete(product.id)}
          style={[styles.deleteBtn]}
        >
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  content: {
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  barcode: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    fontFamily: 'monospace',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2196F3',
  },
  quantity: {
    fontSize: 14,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#2196F3',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  disabledBtn: {
    backgroundColor: '#ccc',
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  deleteBtn: {
    backgroundColor: '#ff6b6b',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  deleteBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default ProductCard;
