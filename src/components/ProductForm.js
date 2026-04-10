import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { validationUtils } from '../utils/validationUtils';
import { barcodeService } from '../services/barcodeService';

export const ProductForm = ({ onSubmit, existingProducts = [] }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [barcode, setBarcode] = useState('');
  const [showBarcodeInput, setShowBarcodeInput] = useState(false);

  const handleSubmit = () => {
    // Validate product details
    const nameValidation = validationUtils.validateProductName(name);
    if (!nameValidation.valid) {
      Alert.alert('Validation Error', nameValidation.message);
      return;
    }

    const priceValidation = validationUtils.validatePrice(price);
    if (!priceValidation.valid) {
      Alert.alert('Validation Error', priceValidation.message);
      return;
    }

    const quantityValidation = validationUtils.validateQuantity(quantity);
    if (!quantityValidation.valid) {
      Alert.alert('Validation Error', quantityValidation.message);
      return;
    }

    // Handle barcode
    let finalBarcode = barcode;
    
    if (!finalBarcode) {
      finalBarcode = barcodeService.generateBarcode();
    } else {
      const barcodeValidation = barcodeService.validateBarcode(finalBarcode);
      if (!barcodeValidation.valid) {
        Alert.alert('Validation Error', barcodeValidation.message);
        return;
      }

      if (!barcodeService.isBarcodeUnique(finalBarcode, existingProducts)) {
        Alert.alert('Validation Error', 'This barcode already exists. Please use a different one.');
        return;
      }

      finalBarcode = barcodeService.formatBarcode(finalBarcode);
    }

    // All validations passed
    onSubmit({
      name: name.trim(),
      price: parseFloat(price),
      quantity: parseInt(quantity, 10),
      barcode: finalBarcode,
    });

    // Reset form
    setName('');
    setPrice('');
    setQuantity('');
    setBarcode('');
    setShowBarcodeInput(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Product</Text>

      <TextInput
        style={styles.input}
        placeholder="Product Name"
        value={name}
        onChangeText={setName}
        placeholderTextColor="#999"
      />

      <TextInput
        style={styles.input}
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        placeholderTextColor="#999"
      />

      <TextInput
        style={styles.input}
        placeholder="Quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="number-pad"
        placeholderTextColor="#999"
      />

      {showBarcodeInput && (
        <TextInput
          style={styles.input}
          placeholder="Enter Barcode (optional)"
          value={barcode}
          onChangeText={setBarcode}
          placeholderTextColor="#999"
        />
      )}

      <TouchableOpacity
        style={styles.barcodeToggleBtn}
        onPress={() => setShowBarcodeInput(!showBarcodeInput)}
      >
        <Text style={styles.barcodeToggleBtnText}>
          {showBarcodeInput ? 'Auto-Generate Barcode' : 'Enter Custom Barcode'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitBtnText}>Add Product</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 14,
    color: '#333',
  },
  barcodeToggleBtn: {
    paddingVertical: 10,
    marginBottom: 12,
  },
  barcodeToggleBtnText: {
    color: '#0066cc',
    fontSize: 14,
    fontWeight: '500',
  },
  submitBtn: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProductForm;
