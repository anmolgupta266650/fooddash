'use client';

import type { ReactNode } from 'react';
import React, { createContext, useContext, useState } from 'react';
import type { WithId } from '@/firebase';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  restaurantName?: string;
}

export type CartItem = WithId<MenuItem> & {
  quantity: number;
};

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: WithId<MenuItem>) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (item: WithId<MenuItem>) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === item.id);
      if (existingItem) {
        return prevItems.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => {
        const existingItem = prevItems.find(i => i.id === itemId);
        if (existingItem && existingItem.quantity > 1) {
            return prevItems.map(i => 
                i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
            );
        }
        return prevItems.filter(i => i.id !== itemId);
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };
  
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getItemCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, getCartTotal, getItemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
