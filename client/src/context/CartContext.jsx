import { createContext, useContext, useMemo, useState } from 'react';
import { getWhatsAppUrl } from '../config/contact';

const CartContext = createContext(null);

export function getUnitPrice(product, quantity) {
  const isWholesale =
    Boolean(product.wholesalePrice) &&
    Boolean(product.minWholesaleQty) &&
    quantity >= product.minWholesaleQty;
  return {
    unitPrice: isWholesale ? product.wholesalePrice : product.retailPrice,
    isWholesale,
  };
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addItem = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + qty }
            : entry
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const setQuantity = (productId, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId ? { ...entry, quantity: nextQty } : entry
      )
    );
  };

  const clearCart = () => setItems([]);

  const summary = useMemo(() => {
    let totalCount = 0;
    let totalAmount = 0;
    let totalSavings = 0;

    for (const { product, quantity } of items) {
      const { unitPrice } = getUnitPrice(product, quantity);
      totalCount += quantity;
      totalAmount += unitPrice * quantity;
      totalSavings += (product.retailPrice - unitPrice) * quantity;
    }

    return { totalCount, totalAmount, totalSavings };
  }, [items]);

  const whatsappCheckoutUrl = useMemo(() => {
    if (items.length === 0) return getWhatsAppUrl();
    const lines = items.map(({ product, quantity }) => {
      const { unitPrice, isWholesale } = getUnitPrice(product, quantity);
      const tier = isWholesale ? 'Wholesale' : 'Retail';
      return `- ${product.name} (${product.size}) x ${quantity} [${tier}: ₹${unitPrice}/pc = ₹${unitPrice * quantity}]`;
    });
    const message = [
      'Hello Sagara Marketing, I would like to enquire about / order:',
      ...lines,
      `Estimated Total: ₹${summary.totalAmount}`,
    ].join('\n');
    return getWhatsAppUrl(message);
  }, [items, summary.totalAmount]);

  const value = {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    addItem,
    setQuantity,
    clearCart,
    summary,
    whatsappCheckoutUrl,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
