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
- **Testing**: UUID for unique IDs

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
5. Tap "Continue Scanning" or "Go to Cart"

### Managing Inventory

1. Navigate to **Inventory** tab
2. View all products with:
   - Product name
   - Barcode
   - Price
   - Stock quantity
3. Actions:
   - **Add to Cart**: For checkout process
   - **Delete**: Remove product from inventory
4. Products with 0 stock show as "Out of Stock"

### Shopping Cart & Checkout

1. Navigate to **Cart** tab
2. View all cart items with:
   - Item name and barcode
   - Unit price
   - Quantity controls (+/-)
   - Item total
3. Actions per item:
   - Increase/decrease quantity
   - Remove from cart
4. View total amount
5. **Checkout Process**:
   - Tap "Checkout" button
   - Confirm total amount
   - Automatic inventory reduction
   - Transaction saved
   - Cart cleared
6. **Add More Items**: Return to Scanner tab

## Validation Rules

### Product Name
- Minimum: 2 characters
- Maximum: 100 characters
- Cannot be empty

### Price
- Must be a valid number
- Must be > 0
- Maximum: 1,000,000

### Quantity
- Must be a valid integer
- Cannot be negative
- Maximum: 1,000,000

### Barcode
- Length: 3-50 characters
- Alphanumeric + dashes and underscores
- Must be unique in inventory
- Auto-generated format: `BC[timestamp][random]`

## Data Storage

### Products
Stored in AsyncStorage as JSON array:
```json
{
  "id": "uuid",
  "name": "Product Name",
  "price": 99.99,
  "quantity": 10,
  "barcode": "BC1234567890",
  "createdAt": "2024-04-10T10:30:00.000Z"
}
```

### Transactions
Stored in AsyncStorage as JSON array:
```json
{
  "id": "uuid",
  "items": [...],
  "total": 299.97,
  "itemCount": 3,
  "timestamp": "2024-04-10T10:45:00.000Z"
}
```

## API Reference

### Redux Store

#### Products Slice
- `setProducts(products)` - Set all products
- `addProduct(product)` - Add new product
- `updateProduct(product)` - Update existing product
- `deleteProduct(productId)` - Delete product
- `updateProductQuantity({productId, quantity})` - Reduce quantity

#### Cart Slice
- `addToCart(product)` - Add product to cart
- `removeFromCart(productId)` - Remove from cart
- `updateCartItemQuantity({productId, quantity})` - Update quantity
- `clearCart()` - Empty cart
- `checkout()` - Process checkout

### Services

#### storageService
- `saveProducts(products)` - Save to AsyncStorage
- `getProducts()` - Retrieve from AsyncStorage
- `saveTransaction(transaction)` - Save transaction
- `getTransactions()` - Get all transactions

#### barcodeService
- `validateBarcode(barcode)` - Validate barcode format
- `isBarcodeUnique(barcode, products)` - Check uniqueness
- `formatBarcode(barcode)` - Standardize format
- `findProductByBarcode(barcode, products)` - Find product
- `generateBarcode()` - Generate new barcode

#### validationUtils
- `validateProductName(name)` - Validate name
- `validatePrice(price)` - Validate price
- `validateQuantity(quantity)` - Validate quantity
- `validateProduct(product)` - Validate entire product
- `formatCurrency(amount)` - Format price display
- `formatNumber(num)` - Format quantity display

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
✅ Error handling and user feedback
✅ Redux state management

## Testing

### Manual Testing Checklist

1. **Add Products**
   - [ ] Add product with all fields
   - [ ] Test validation with invalid inputs
   - [ ] Verify auto-generated barcode
   - [ ] Test custom barcode entry
   - [ ] Check duplicate barcode rejection

2. **Scan Products**
   - [ ] Test camera scanning
   - [ ] Test manual entry
   - [ ] Verify product not found handling
   - [ ] Check out of stock handling

3. **Cart Management**
   - [ ] Add items via scan
   - [ ] Adjust quantities
   - [ ] Remove items
   - [ ] View correct totals

4. **Checkout**
   - [ ] Complete purchase
   - [ ] Verify inventory reduction
   - [ ] Check transaction saved
   - [ ] Confirm cart cleared

5. **Data Persistence**
   - [ ] Close and reopen app
   - [ ] Verify products persisted
   - [ ] Check transactions maintained

## Known Issues & Limitations

- Web version: Camera scanning not available (use manual entry)
- iPad: Some UI elements may need responsive adjustments
- Barcode Scanner: Best with clear, direct lighting
- Transaction History: Currently stored locally only

## Performance Optimization

- Redux for efficient state management
- Memoized components for re-renders
- AsyncStorage batching for fast access
- Optimized list rendering with FlatList
- Minimal re-renders with selector memoization

## Security Considerations

- No user authentication (local use only)
- Data stored locally on device
- No network communication
- Transaction data remains on device
- No server-side data transmissions

## Future Enhancements

- User authentication
- Cloud backup/sync
- Advanced reporting
- Inventory analytics
- Multi-user support
- Export to CSV/PDF
- Barcode generation
- Receipt printing
- Offline mode confirmation
- Dark theme support

## Troubleshooting

### App Won't Start
1. Clear node_modules: `rm -rf node_modules`
2. Reinstall: `npm install`
3. Clear Expo cache: `expo start --clear`

### Camera Permission Denied
1. Go to device settings
2. Find InventoryApp
3. Grant camera permission
4. Restart app

### Barcode Not Scanning
1. Ensure good lighting
2. Clean camera lens
3. Try manual entry mode
4. Check barcode format validity

### Data Not Persisting
1. Ensure AsyncStorage has permissions
2. Check device storage space
3. Clear app cache and retry
4. Check browser console for errors

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is provided for evaluation purposes.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the documentation
3. Check the code comments
4. Contact support team

## Version History

### v1.0.0 (2024-04-10)
- Initial release
- Complete inventory management system
- Barcode/QR scanning
- Shopping cart with checkout
- Local data persistence
- Comprehensive validation

---

**Project Deadline**: 48 hours from assignment date  
**Status**: ✅ Complete

Built with ❤️ using React Native & Expo
