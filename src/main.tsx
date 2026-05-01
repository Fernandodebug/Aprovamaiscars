import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import App from './App';
import './index.css';

// Placeholder empty components to prevent import errors before they are created
import Vehicles from './pages/Vehicles';
import Financing from './pages/Financing';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<App />} />
          <Route path="veiculos" element={<Vehicles />} />
          <Route path="financiamento" element={<Financing />} />
          <Route path="sobre" element={<About />} />
          <Route path="contato" element={<Contact />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<div className="h-96 flex items-center justify-center text-white text-2xl">404 - Página não encontrada</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
