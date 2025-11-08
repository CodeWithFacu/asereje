import { motion } from 'motion/react';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navLinks = [
    { name: "Productos", href: "#productos" },
    { name: "Ingredientes", href: "#ingredientes" },
    { name: "Sostenibilidad", href: "#sostenibilidad" },
    { name: "Nosotros", href: "#nosotros" }
  ];
  
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#FEFDFB]/95 backdrop-blur-md border-b border-[#C8B8A8]/20"
    >
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            className="font-serif text-2xl text-[#3D3930] tracking-wide"
          >
            PURELIA
          </motion.a>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ y: -2 }}
                className="text-[#3D3930] hover:text-[#8B9476] transition-colors duration-200 tracking-wide"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
          
          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 hover:bg-[#F5F1E8] rounded-full transition-colors duration-200"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-[#3D3930]" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block p-2 hover:bg-[#F5F1E8] rounded-full transition-colors duration-200"
              aria-label="Account"
            >
              <User className="w-5 h-5 text-[#3D3930]" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 hover:bg-[#F5F1E8] rounded-full transition-colors duration-200"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-5 h-5 text-[#3D3930]" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8B9476] text-white rounded-full flex items-center justify-center text-xs">
                0
              </span>
            </motion.button>
            
            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-[#F5F1E8] rounded-full transition-colors duration-200"
              aria-label="Menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-[#3D3930]" />
              ) : (
                <Menu className="w-6 h-6 text-[#3D3930]" />
              )}
            </motion.button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden border-t border-[#C8B8A8]/20 bg-[#FEFDFB]"
        >
          <div className="container mx-auto px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ x: 4 }}
                onClick={() => setIsMenuOpen(false)}
                className="block text-[#3D3930] hover:text-[#8B9476] transition-colors duration-200 py-2"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
