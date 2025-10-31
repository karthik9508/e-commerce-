import '../styles/globals.css';
import { CartProvider } from '../components/cart/CartContext';
import ErrorBoundary from '../components/ui/ErrorBoundary';

export default function App({ Component, pageProps }) {
  return (
    <ErrorBoundary>
      <CartProvider>
        <Component {...pageProps} />
      </CartProvider>
    </ErrorBoundary>
  );
}