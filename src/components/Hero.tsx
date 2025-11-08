import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FEFDFB]">
      <div className="container mx-auto px-6 lg:px-16 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block"
          >
            <span className="px-4 py-2 bg-[#8B9476]/10 text-[#8B9476] rounded-full tracking-wider">
              SKINCARE NATURAL
            </span>
          </motion.div>
          
          <h1 className="font-serif text-5xl md:text-7xl text-[#3D3930] leading-tight">
            Pureza que 
            <span className="block mt-2">se siente</span>
          </h1>
          
          <p className="text-lg text-[#6B6558] max-w-md mx-auto lg:mx-0 leading-relaxed">
            Ingredientes naturales seleccionados cuidadosamente para revelar la 
            belleza auténtica de tu piel. Lujo consciente, resultados visibles.
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-[#8B9476] text-white rounded-sm hover:bg-[#7A8367] transition-colors duration-300 shadow-lg shadow-[#8B9476]/20"
            >
              Explorar productos
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 border-2 border-[#C8B8A8] text-[#3D3930] rounded-sm hover:bg-[#C8B8A8]/10 transition-colors duration-300"
            >
              Nuestra historia
            </motion.button>
          </motion.div>
        </motion.div>
        
        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-square rounded-lg overflow-hidden shadow-2xl shadow-[#8B9476]/20">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1615151857089-02bd204c9649?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjBwcm9kdWN0JTIwc2hhZG93fGVufDF8fHx8MTc2MjYxNzIzMXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="PURELIA natural skincare products"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Decorative Elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -top-8 -right-8 w-32 h-32 border border-[#C8B8A8]/30 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-12 -left-12 w-40 h-40 border border-[#8B9476]/20 rounded-full"
          />
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-[#8B9476]"
        >
          <span className="text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-12 bg-[#8B9476]/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
