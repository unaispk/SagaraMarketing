import { Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import EnquiryDrawer from './components/EnquiryDrawer';
import Home from './pages/Home';
import Products from './pages/Products';

export default function App() {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[#fbfdfb] text-slate-800">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
        <EnquiryDrawer />
      </div>
    </CartProvider>
  );
}
