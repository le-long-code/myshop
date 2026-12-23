'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import {
  type CartItem,
  type CartPricingSummary,
  type LicenseType,
  LOCALE_COOKIE_NAME,
  type Locale,
} from '@/lib/domain/types';
import { CartObserverStore } from '@/lib/domain/cartStore';
import { calculateCartPricing } from '@/lib/domain/pricing';
import { productRepository } from '@/lib/catalog/repository';
import { type Dictionary, dictionaries, normalizeLocale } from '@/lib/i18n/dictionaries';

const CART_STORAGE_KEY = 'dailycious_cart_v1';
const LOCALE_STORAGE_KEY = 'dailycious_locale_v1';

interface ToastMessage {
  id: number;
  text: string;
}

interface AppContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  dict: Dictionary;
  cartItems: CartItem[];
  pricing: CartPricingSummary;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (productId: string, license: LicenseType) => void;
  updateCartQuantity: (productId: string, license: LicenseType, quantity: number) => void;
  removeFromCart: (productId: string, license: LicenseType) => void;
  clearCart: () => void;
  notify: (text: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [store] = useState(() => new CartObserverStore([]));
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    const unsubscribe = store.subscribe((nextItems) => {
      setCartItems(nextItems);
      try {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      } catch {
        // Ignore storage quota errors in restricted browsing contexts.
      }
    });

    const hydrationTask = window.setTimeout(() => {
      try {
        const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) {
            store.hydrate(parsed);
          }
        }
        const urlParams = new URLSearchParams(window.location.search);
        const urlLang = urlParams.get('lang');
        const storedLang = window.localStorage.getItem(LOCALE_STORAGE_KEY);
        const resolved = urlLang
          ? normalizeLocale(urlLang)
          : storedLang
          ? normalizeLocale(storedLang)
          : initialLocale;
        if (resolved !== initialLocale) {
          setLocaleState(resolved);
          document.documentElement.lang = resolved;
          document.cookie = `${LOCALE_COOKIE_NAME}=${resolved}; path=/; max-age=31536000; SameSite=Lax`;
        }
      } catch {
        // Safe fallback when storage is unavailable.
      }
    }, 0);

    return () => {
      window.clearTimeout(hydrationTask);
      unsubscribe();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [initialLocale, store]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
      document.cookie = `${LOCALE_COOKIE_NAME}=${next}; path=/; max-age=31536000; SameSite=Lax`;
    }
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures.
    }
  }, []);

  const dict = dictionaries[locale];

  const addToCart = useCallback(
    (productId: string, license: LicenseType) => {
      const product = productRepository.getById(productId);
      if (!product) return;
      store.addItem(productId, license, 1);
      setIsCartOpen(true);
      notify(dict.toast.addedToBag(product.i18n[locale].title));
    },
    [dict.toast, locale, notify, store]
  );

  const updateCartQuantity = useCallback(
    (productId: string, license: LicenseType, quantity: number) => {
      store.updateQuantity(productId, license, quantity);
    },
    [store]
  );

  const removeFromCart = useCallback(
    (productId: string, license: LicenseType) => {
      store.removeItem(productId, license);
    },
    [store]
  );

  const clearCart = useCallback(() => {
    store.clear();
  }, [store]);

  const pricing = useMemo(
    () => calculateCartPricing(cartItems, (id) => productRepository.getById(id)),
    [cartItems]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      dict,
      cartItems,
      pricing,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      notify,
    }),
    [
      locale,
      setLocale,
      dict,
      cartItems,
      pricing,
      isCartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      notify,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2"
      >
        <AnimatePresence>
          {toast ? (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-lg"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
              <span>{toast.text}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProviders');
  }
  return ctx;
}
