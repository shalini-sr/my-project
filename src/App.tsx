import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout.tsx';
import PageTransition from './components/PageTransition.tsx';
import Home from './pages/Home.tsx';
import Products from './pages/Products.tsx';
import Infrastructure from './pages/Infrastructure.tsx';
import Contact from './pages/Contact.tsx';
import GetQuote from './pages/GetQuote.tsx';
import Catalogue from './pages/Catalogue.tsx';
import Login from './pages/Login.tsx';
import Orders from './pages/Orders.tsx';
import './App.css';

function App() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/get-quote" element={<GetQuote />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/login" element={<Login />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </Layout>
  );
}

export default App;
