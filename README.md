# Mobile Inventory Management Application

A full-featured React Native (Expo) application for managing inventory, scanning barcodes/QR codes, and processing sales with real-time cart management.

## Features

### 1. **Add Product** ✨
- Add new products with:
  - Product Name (2-100 characters)
  - Price (> 0, up to 1,000,000)
  - Quantity (0 or more)
  - Barcode/QR Code (auto-generated or custom)
- Automatic barcode generation if not provided
- Duplicate barcode prevention
- Data persistence via AsyncStorage

### 2. **Scan Product** 📱
- Camera-based barcode/QR code scanning
- Real-time product lookup
- Manual barcode entry option
- Automatic product addition to cart on scan
- Stock availability check
- Unknown barcode handling

### 3. **Simple Billing** 🛒
- Shopping cart management
- Real-time total calculation
- Quantity adjustment per item
- Item removal from cart
- Automatic inventory reduction on checkout
- Transaction history

### 4. **Local Storage** 💾
- AsyncStorage for persistent data
- Products storage
- Transaction history tracking
- Automatic data synchronization

### 5. **Validation** ✓
- Product name validation
- Price validation
- Quantity validation
- Barcode duplication checking
- Barcode format validation
- Stock availability checks
- Comprehensive error messaging

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd InventoryApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/emulator**
   - **Android**: `npm run android` (requires Android emulator or device)
   - **iOS**: `npm run ios` (requires macOS and Xcode)
   - **Expo Go App**: Scan QR code with Expo Go app on your phone

## Project Structure

```
InventoryApp/
├── src/
│   ├── redux/
│   │   ├── store.js              # Redux store configuration
│   │   ├── productsSlice.js      # Products state management
│   │   └── cartSlice.js          # Cart state management
│   ├── screens/
│   │   ├── ProductListScreen.js  # View all products
│   │   ├── AddProductScreen.js   # Add new products
│   │   ├── ScannerScreen.js      # Barcode/QR scanning
│   │   └── CartScreen.js         # Shopping cart & checkout
│   ├── components/
│   │   ├── ProductForm.js        # Product input form
│   │   ├── ProductCard.js        # Product item display
│   │   └── CartItem.js           # Cart item display
│   ├── services/
│   │   ├── storageService.js     # AsyncStorage operations
│   │   └── barcodeService.js     # Barcode utilities
│   └── utils/
│       └── validationUtils.js    # Validation utilities
├── index.js                       # App entry point
├── app.json                       # Expo configuration
└── package.json                   # Dependencies
```

## Tech Stack

- **Framework**: React Native (Expo)
- **State Management**: Redux + Redux Toolkit
- **Navigation**: React Navigation (Bottom Tab Navigator)
- **Local Storage**: AsyncStorage
- **Camera**: Expo Camera & Expo Barcode Scanner
- **Styling**: React Native StyleSheet

## Usage Guide

### Adding Products

1. Navigate to **Add Product** tab
2. Enter product details:
   - Product name (required, 2-100 characters)
   - Price (required, must be > 0)
   - Quantity (required, must be ≥ 0)
   - Barcode (optional, auto-generated if not provided)
3. Toggle between auto-generated and custom barcode
4. Tap **"Add Product"** button
5. Product is saved locally and appears in Inventory

### Scanning Products

1. Navigate to **Scan** tab
2. **Camera Mode**: Point camera at barcode/QR code
3. **Manual Mode**: 
   - Tap "Manual Entry" button
   - Enter barcode manually
   - Tap "Search"
4. Product is automatically added to cart on successful scan

### Managing Inventory

1. Navigate to **Inventory** tab
2. View all products with name, barcode, price, and stock
3. Actions: Add to Cart, Delete product

### Shopping Cart & Checkout

1. Navigate to **Cart** tab
2. Adjust quantities, remove items
3. View total amount
4. Tap "Checkout" to complete purchase
5. Inventory automatically reduces

## Validation Rules

- **Product Name**: 2-100 characters (required)
- **Price**: > 0, max 1,000,000 (required)
- **Quantity**: ≥ 0, max 1,000,000 (required)
- **Barcode**: 3-50 alphanumeric characters (unique, auto-generated if not provided)

## Data Storage

All data is stored locally using AsyncStorage:
- Products with details
- Transaction history
- No server-side storage

## Features Implemented

✅ Add products with auto-generated/custom barcodes
✅ Camera-based barcode scanning
✅ Manual barcode entry option
✅ Shopping cart management
✅ Real-time total calculation
✅ Product inventory management
✅ Local data persistence (AsyncStorage)
✅ Comprehensive input validation
✅ Duplicate barcode prevention
✅ Stock availability checks
✅ Transaction history
✅ Responsive UI design
✅ Redux state management

## Troubleshooting

### App Won't Start
```bash
rm -rf node_modules
npm install
expo start --clear
```

### Camera Permission Denied
1. Go to device settings
2. Grant InventoryApp camera permission
3. Restart app

### Barcode Not Scanning
1. Ensure good lighting
2. Clean camera lens
3. Try manual entry mode

## Scripts

- `npm start` - Start development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web

## Built With

- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Navigation](https://reactnavigation.org/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)

## License

This project is provided for evaluation purposes.

---

**Status**: ✅ Complete  
Built with ❤️ using React Native & Expo
