import { Route, Routes } from 'react-router-dom';
<<<<<<< HEAD
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import EnquiryDrawer from './components/EnquiryDrawer';
=======
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
import Home from './pages/Home';
import Products from './pages/Products';

export default function App() {
  return (
<<<<<<< HEAD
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
=======
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
  );
}
