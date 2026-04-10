export const validationUtils = {
  /**
   * Validate product name
   */
  validateProductName(name) {
    if (!name || typeof name !== 'string') {
      return { valid: false, message: 'Product name must be a string' };
    }

    const trimmed = name.trim();
    if (trimmed.length === 0) {
      return { valid: false, message: 'Product name cannot be empty' };
    }

    if (trimmed.length < 2) {
      return { valid: false, message: 'Product name must be at least 2 characters' };
    }

    if (trimmed.length > 100) {
      return { valid: false, message: 'Product name must not exceed 100 characters' };
    }

    return { valid: true, message: 'Product name is valid' };
  },

  /**
   * Validate product price
   */
  validatePrice(price) {
    const numPrice = parseFloat(price);

    if (isNaN(numPrice)) {
      return { valid: false, message: 'Price must be a valid number' };
    }

    if (numPrice <= 0) {
      return { valid: false, message: 'Price must be greater than 0' };
    }

    if (numPrice > 1000000) {
      return { valid: false, message: 'Price is too high' };
    }

    return { valid: true, message: 'Price is valid' };
  },

  /**
   * Validate product quantity
   */
  validateQuantity(quantity) {
    const numQuantity = parseInt(quantity, 10);

    if (isNaN(numQuantity)) {
      return { valid: false, message: 'Quantity must be a valid number' };
    }

    if (numQuantity < 0) {
      return { valid: false, message: 'Quantity cannot be negative' };
    }

    if (numQuantity > 1000000) {
      return { valid: false, message: 'Quantity is too large' };
    }

    return { valid: true, message: 'Quantity is valid' };
  },

  /**
   * Validate entire product
   */
  validateProduct(product) {
    const nameValidation = this.validateProductName(product.name);
    if (!nameValidation.valid) return nameValidation;

    const priceValidation = this.validatePrice(product.price);
    if (!priceValidation.valid) return priceValidation;

    const quantityValidation = this.validateQuantity(product.quantity);
    if (!quantityValidation.valid) return quantityValidation;

    return { valid: true, message: 'Product is valid' };
  },

  /**
   * Format currency
   */
  formatCurrency(amount) {
    return `$${parseFloat(amount).toFixed(2)}`;
  },

  /**
   * Format number with commas
   */
  formatNumber(num) {
    return parseInt(num).toLocaleString();
  },
};

export default validationUtils;
