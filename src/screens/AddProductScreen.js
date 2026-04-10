import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, setProducts } from '../redux/productsSlice';
import ProductForm from '../components/ProductForm';
import storageService from '../services/storageService';

const generateId = () => `prod-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export const AddProductScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddProduct = async (newProduct) => {
    setIsSubmitting(true);
    try {
      // Dispatch to Redux
      dispatch(addProduct(newProduct));

      // Get updated products and save to storage
      const updatedProducts = [...products, {
        id: generateId(),
        ...newProduct,
      }];

      await storageService.saveProducts(updatedProducts);

      Alert.alert('Success', 'Product added successfully!');

      // Reset form after short delay
      setTimeout(() => {
        navigation.goBack();
      }, 500);
    } catch (error) {
      console.error('Error adding product:', error);
      Alert.alert('Error', 'Failed to add product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <ProductForm
          onSubmit={handleAddProduct}
          existingProducts={products}
        />

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Tips:</Text>
          <Text style={styles.infoText}>• Product name must be 2-100 characters</Text>
          <Text style={styles.infoText}>• Price must be greater than 0</Text>
          <Text style={styles.infoText}>• Quantity must be non-negative</Text>
          <Text style={styles.infoText}>• Barcode is auto-generated if not provided</Text>
          <Text style={styles.infoText}>• Each barcode must be unique</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  content: {
    padding: 16,
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976d2',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#1565c0',
    marginBottom: 4,
    lineHeight: 18,
  },
});

export default AddProductScreen;
