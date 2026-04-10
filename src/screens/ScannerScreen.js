import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { barcodeService } from '../services/barcodeService';

export const ScannerScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [manualBarcode, setManualBarcode] = useState('');
  const [manualMode, setManualMode] = useState(false);
  const products = useSelector(state => state.products.items);

  useEffect(() => {
    requestPermission();
  }, [requestPermission]);

  const handleBarcodeScan = (barcode) => {
    // Find product by barcode
    const product = barcodeService.findProductByBarcode(barcode, products);

    if (!product) {
      Alert.alert(
        'Product Not Found',
        `No product found with barcode: ${barcode}`,
        [
          { text: 'Try Again', onPress: () => setScanned(false) },
          { text: 'Cancel', onPress: () => {} },
        ]
      );
      return;
    }

    if (product.quantity <= 0) {
      Alert.alert(
        'Out of Stock',
        `${product.name} is currently out of stock.`,
        [{ text: 'OK', onPress: () => setScanned(false) }]
      );
      return;
    }

    // Add to cart
    dispatch(addToCart(product));
    Alert.alert(
      'Success',
      `${product.name} added to cart!\n\nPrice: $${product.price.toFixed(2)}`,
      [
        { text: 'Continue Scanning', onPress: () => setScanned(false) },
        { text: 'Go to Cart', onPress: () => navigation.navigate('Cart') },
      ]
    );
  };

  const handleManualEntry = () => {
    const trimmed = manualBarcode.trim();
    if (!trimmed) {
      Alert.alert('Error', 'Please enter a barcode');
      return;
    }

    setManualBarcode('');
    handleBarcodeScan(trimmed);
  };

  if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.text}>Camera permission is required</Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={styles.permissionBtn}
        >
          <Text style={styles.permissionBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!manualMode ? (
        <>
          <CameraView
            style={styles.camera}
            onBarcodeScanned={scanned ? undefined : ({ data }) => {
              setScanned(true);
              handleBarcodeScan(data);
            }}
          >
            <View style={styles.overlay}>
              <View style={styles.focusBox} />
              <Text style={styles.scanText}>Align barcode within the frame</Text>
            </View>
          </CameraView>

          <View style={styles.controls}>
            <TouchableOpacity
              onPress={() => setManualMode(true)}
              style={styles.modeToggleBtn}
            >
              <Text style={styles.modeToggleBtnText}>Manual Entry</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.manualContainer}>
          <Text style={styles.manualTitle}>Manual Barcode Entry</Text>

          <TextInput
            style={styles.barcodeInput}
            placeholder="Enter barcode"
            value={manualBarcode}
            onChangeText={setManualBarcode}
            onSubmitEditing={handleManualEntry}
            autoFocus
            placeholderTextColor="#ccc"
          />

          <TouchableOpacity
            onPress={handleManualEntry}
            style={styles.submitBtn}
          >
            <Text style={styles.submitBtnText}>Search</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setManualMode(false);
              setManualBarcode('');
            }}
            style={styles.backBtn}
          >
            <Text style={styles.backBtnText}>Back to Camera</Text>
          </TouchableOpacity>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Total Products: {products.length}
            </Text>
            <Text style={styles.infoText}>
              In Stock: {products.filter(p => p.quantity > 0).length}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  focusBox: {
    width: 250,
    height: 120,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 8,
  },
  scanText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
  },
  controls: {
    backgroundColor: '#000',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  modeToggleBtn: {
    backgroundColor: '#0066cc',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  modeToggleBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  manualContainer: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  manualTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  barcodeInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
    color: '#333',
  },
  submitBtn: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  backBtn: {
    backgroundColor: '#999',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 16,
  },
  backBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 6,
    marginTop: 16,
  },
  infoText: {
    fontSize: 14,
    color: '#1976d2',
    marginBottom: 4,
  },
  text: {
    fontSize: 16,
    color: '#333',
    marginBottom: 16,
  },
  permissionBtn: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
  },
  permissionBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ScannerScreen;
