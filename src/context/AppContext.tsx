import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Drug, Pharmacy, CartItem, Order } from '../types';
import { SEED_USER, SEED_PHARMACIES, SEED_DRUGS } from '../data/seedData';

interface AppContextType {
  currentView: string;
  navigate: (view: string, params?: Record<string, any>) => void;
  goBack: () => void;
  viewParams: Record<string, any>;
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
  cart: CartItem[];
  addToCart: (drug: Drug, pharmacy: Pharmacy, quantity?: number) => void;
  removeFromCart: (drugId: string) => void;
  updateCartQuantity: (drugId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  activeOrderId: string | null;
  setActiveOrderId: (id: string | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [viewParams, setViewParams] = useState<Record<string, any>>({});
  const [historyStack, setHistoryStack] = useState<Array<{ view: string; params: Record<string, any> }>>([]);
  const [user, setUser] = useState<User>(SEED_USER);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const navigate = (view: string, params: Record<string, any> = {}) => {
    setHistoryStack((prev) => [...prev, { view: currentView, params: viewParams }]);
    setCurrentView(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (historyStack.length > 0) {
      const prev = historyStack[historyStack.length - 1];
      setHistoryStack((old) => old.slice(0, -1));
      setCurrentView(prev.view);
      setViewParams(prev.params);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (user.role === 'pharmacy') {
        setCurrentView('pharmacy-dashboard');
      } else if (user.role === 'rider') {
        setCurrentView('rider-dashboard');
      } else {
        setCurrentView('home');
      }
      setViewParams({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const addToCart = (drug: Drug, pharmacy: Pharmacy, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.drug._id === drug._id);
      if (existing) {
        return prevCart.map((item) =>
          item.drug._id === drug._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { drug, pharmacy, quantity }];
    });
    showToast(`Added ${drug.name} to cart`);
  };

  const removeFromCart = (drugId: string) => {
    setCart((prev) => prev.filter((item) => item.drug._id !== drugId));
    showToast('Item removed from cart');
  };

  const updateCartQuantity = (drugId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(drugId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.drug._id === drugId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.drug.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        currentView,
        navigate,
        goBack,
        viewParams,
        user,
        setUser,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartCount,
        activeOrderId,
        setActiveOrderId,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
