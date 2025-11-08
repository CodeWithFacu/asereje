import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const products = [
  {
    id: 1,
    name: "Serum Iluminador",
    category: "TRATAMIENTO",
    price: "€48",
    image: "https://images.unsplash.com/photo-1743309026555-97f545a08490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc2VydW0lMjBib3R0bGV8ZW58MXx8fHwxNzYyNjE3MjMyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Vitamina C pura con extracto de rosa mosqueta"
  },
  {
    id: 2,
    name: "Crema Hidratante",
    category: "DIARIO",
    price: "€42",
    image: "https://images.unsplash.com/photo-1688413427501-3e4fac58ede1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwZmFjZSUyMGNyZWFtJTIwamFyfGVufDF8fHx8MTc2MjYxNzIzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Ácido hialurónico con aloe vera orgánico"
  },
  {
    id: 3,
    name: "Aceite Facial",
    category: "NOCTURNO",
    price: "€55",
    image: "https://images.unsplash.com/photo-1596642748852-5596416147ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwc2tpbmNhcmUlMjBib3R0bGV8ZW58MXx8fHwxNzYyNjE3MjMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Mezcla de aceites botánicos premium"
  }
];

export function FeaturedProducts() {
  return (
    <section className="py-32 bg-[#F5F1E8]">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20 space-y-4"
        >
          <span className="text-[#8B9476] tracking-widest">BESTSELLERS</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#3D3930]">
            Productos esenciales
          </h2>
          <p className="text-[#6B6558] leading-relaxed">
            Fórmulas minimalistas con ingredientes máximos. Cada producto está 
            diseñado para trabajar en armonía con tu piel.
          </p>
        </motion.div>
        
        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-white mb-6 shadow-lg shadow-black/5">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-[#8B9476]/90 flex items-center justify-center"
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-3 bg-white text-[#8B9476] rounded-sm"
                    >
                      Ver detalles
                    </motion.button>
                  </motion.div>
                </div>
                
                {/* Product Info */}
                <div className="space-y-2">
                  <span className="text-xs text-[#8B9476] tracking-widest">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-2xl text-[#3D3930]">
                    {product.name}
                  </h3>
                  <p className="text-[#6B6558]">
                    {product.description}
                  </p>
                  <p className="text-[#3D3930] pt-2">
                    {product.price}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-4 border-2 border-[#8B9476] text-[#8B9476] rounded-sm hover:bg-[#8B9476] hover:text-white transition-colors duration-300"
          >
            Ver toda la colección
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
