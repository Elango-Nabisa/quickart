import React, { createContext, useContext, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Create context
const CartContext = createContext();

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

// Provider component
export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('quickcart-cart', []);
  const [orders, setOrders] = useLocalStorage('quickkart-orders', []);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const extractPrice = (value) => {
    const cleaned = String(value).replace(/[^0-9.-]+/g, '');
    const number = parseFloat(cleaned);
    return Number.isNaN(number) ? 0 : number;
  };

  const addOrder = (order) => {
    setOrders((prevOrders) => [...prevOrders, order]);
  };

  const addToCart = (product) => {
    const price = extractPrice(product.price);

    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, price, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart => prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const toggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((total, item) => total + (extractPrice(item.price) * item.quantity), 0),
    [cart]
  );

  const value = useMemo(() => ({
    cart,
    orders,
    isCartOpen,
    addToCart,
    addOrder,
    removeFromCart,
    updateQuantity,
    toggleCart,
    clearCart,
    getTotalItems: () => totalItems,
    getTotalPrice: () => totalPrice,
  }), [cart, orders, isCartOpen, totalItems, totalPrice]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
