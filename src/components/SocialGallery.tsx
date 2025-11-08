import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Instagram } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1515020670732-a82cf924258e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG5hdHVyYWwlMjBiZWF1dHl8ZW58MXx8fHwxNzYyNjE3MjM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    username: "@sofia.wellness"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1620917669809-1af0497965de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHJvdXRpbmUlMjBtaW5pbWFsfGVufDF8fHx8MTc2MjYwMzk2OXww&ixlib=rb-4.1.0&q=80&w=1080",
    username: "@minimal.rituals"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1727186434861-23e182dd4722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc3BhJTIwYWVzdGhldGljfGVufDF8fHx8MTc2MjYxNzIzNXww&ixlib=rb-4.1.0&q=80&w=1080",
    username: "@green.beauty"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1615151857089-02bd204c9649?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjBwcm9kdWN0JTIwc2hhZG93fGVufDF8fHx8MTc2MjYxNzIzMXww&ixlib=rb-4.1.0&q=80&w=1080",
    username: "@pure.living"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1688413427501-3e4fac58ede1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwZmFjZSUyMGNyZWFtJTIwamFyfGVufDF8fHx8MTc2MjYxNzIzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    username: "@organic.essence"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1596642748852-5596416147ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwc2tpbmNhcmUlMjBib3R0bGV8ZW58MXx8fHwxNzYyNjE3MjMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    username: "@botanical.care"
  }
];

export function SocialGallery() {
  return (
    <section className="py-32 bg-[#FEFDFB]">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <span className="text-[#8B9476] tracking-widest">NUESTRA COMUNIDAD</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#3D3930]">
            #PURELIAMoment
          </h2>
          <p className="text-[#6B6558] leading-relaxed">
            Únete a miles de personas que comparten su viaje hacia una belleza 
            más natural y consciente.
          </p>
        </motion.div>
        
        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="group relative aspect-square overflow-hidden rounded-sm cursor-pointer"
            >
              <ImageWithFallback
                src={item.image}
                alt={`Post by ${item.username}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#8B9476]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-white text-center space-y-2">
                  <Instagram className="w-8 h-8 mx-auto" />
                  <div className="text-sm">{item.username}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center space-y-4"
        >
          <p className="text-[#6B6558]">
            Comparte tu momento PURELIA y aparece en nuestra galería
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-[#E1306C] to-[#C13584] text-white rounded-sm hover:opacity-90 transition-opacity duration-300 shadow-lg"
          >
            <Instagram className="w-5 h-5" />
            Síguenos en Instagram
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
