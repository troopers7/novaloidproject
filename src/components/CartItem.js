import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { validationUtils } from '../utils/validationUtils';

export const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const itemTotal = item.price * item.cartQuantity;

  const handleDecrease = () => {
    if (item.cartQuantity > 1) {
      onUpdateQuantity(item.id, item.cartQuantity - 1);
    }
  };

  const handleIncrease = () => {
    if (item.cartQuantity < item.quantity) {
      onUpdateQuantity(item.id, item.cartQuantity + 1);
    } else {
      // Can't increase beyond available stock
      return;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.barcode}>{item.barcode}</Text>
        </View>

        <View style={styles.details}>
          <Text style={styles.price}>{validationUtils.formatCurrency(item.price)}</Text>
          <View style={styles.quantityControl}>
            <TouchableOpacity
              onPress={handleDecrease}
              style={styles.quantityBtn}
            >
              <Text style={styles.quantityBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.quantityValue}>{item.cartQuantity}</Text>
            <TouchableOpacity
              onPress={handleIncrease}
              style={[styles.quantityBtn, item.cartQuantity >= item.quantity && styles.disabledQuantityBtn]}
              disabled={item.cartQuantity >= item.quantity}
            >
              <Text style={styles.quantityBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.total}>{validationUtils.formatCurrency(itemTotal)}</Text>
          <TouchableOpacity
            onPress={() => onRemove(item.id)}
            style={styles.removeBtn}
          >
            <Text style={styles.removeBtnText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    overflow: 'hidden',
  },
  content: {
    padding: 12,
  },
  header: {
    marginBottom: 10,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  barcode: {
    fontSize: 12,
    color: '#999',
    fontFamily: 'monospace',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2196F3',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 6,
    overflow: 'hidden',
  },
  quantityBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e0e0e0',
  },
  disabledQuantityBtn: {
    backgroundColor: '#f0f0f0',
  },
  quantityBtnText: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
  },
  quantityValue: {
    paddingHorizontal: 12,
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  total: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4CAF50',
  },
  removeBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#ff6b6b',
    borderRadius: 4,
  },
  removeBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default CartItem;
