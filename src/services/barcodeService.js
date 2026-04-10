export const barcodeService = {
  /**
   * Validates barcode format
   * Accepts alphanumeric strings with length 3-50
   */
  validateBarcode(barcode) {
    if (!barcode || typeof barcode !== 'string') {
      return { valid: false, message: 'Barcode must be a string' };
    }

    const trimmed = barcode.trim();
    if (trimmed.length === 0) {
      return { valid: false, message: 'Barcode cannot be empty' };
    }

    if (trimmed.length < 3 || trimmed.length > 50) {
      return { valid: false, message: 'Barcode must be between 3 and 50 characters' };
    }

    const validPattern = /^[a-zA-Z0-9\-_]+$/;
    if (!validPattern.test(trimmed)) {
      return { valid: false, message: 'Barcode can only contain alphanumeric characters, dashes, and underscores' };
    }

    return { valid: true, message: 'Barcode is valid' };
  },

  /**
   * Check if barcode already exists in products
   */
  isBarcodeUnique(barcode, existingProducts) {
    return !existingProducts.some(p => p.barcode.toLowerCase() === barcode.toLowerCase());
  },

  /**
   * Format barcode for consistency
   */
  formatBarcode(barcode) {
    return barcode.trim().toUpperCase();
  },

  /**
   * Find product by barcode
   */
  findProductByBarcode(barcode, products) {
    return products.find(p => p.barcode.toLowerCase() === barcode.toLowerCase());
  },

  /**
   * Generate barcode if not provided
   */
  generateBarcode() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 9);
    return `BC${timestamp}${random}`.toUpperCase();
  },
};

export default barcodeService;
