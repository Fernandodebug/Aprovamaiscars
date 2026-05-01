import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-dark selection:bg-primary selection:text-dark">
      <Navbar />
      <main className="flex-grow pt-32 md:pt-40">
        <Outlet />
      </main>
      <Footer />
      
      {/* Fixed WhatsApp Button */}
      <motion.a
        href="https://wa.me/5561998641917"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Fale conosco pelo WhatsApp"
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  );
}
