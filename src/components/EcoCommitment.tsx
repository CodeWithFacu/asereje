import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Recycle, Package, Heart, Sprout } from 'lucide-react';

const commitments = [
  {
    icon: Recycle,
    title: "Envases reciclables",
    description: "100% vidrio y materiales biodegradables"
  },
  {
    icon: Package,
    title: "Empaque minimalista",
    description: "Reducimos residuos sin sacrificar elegancia"
  },
  {
    icon: Heart,
    title: "Cruelty-free",
    description: "Nunca testamos en animales, certificado oficial"
  },
  {
    icon: Sprout,
    title: "Carbono neutral",
    description: "Compensamos nuestra huella ambiental"
  }
];

export function EcoCommitment() {
  return (
    <section className="py-32 bg-[#8B9476] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <span className="text-[#E8EDE3] tracking-widest">COMPROMISO ECOLÓGICO</span>
          <h2 className="font-serif text-4xl md:text-5xl">
            Belleza que cuida el planeta
          </h2>
          <p className="text-[#E8EDE3] text-lg leading-relaxed">
            Cada decisión que tomamos está guiada por nuestro respeto hacia la 
            naturaleza. Skincare consciente para un futuro sostenible.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Commitments Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {commitments.map((commitment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-sm border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <commitment.icon className="w-10 h-10 mb-4" />
                <h3 className="font-serif text-xl mb-2">
                  {commitment.title}
                </h3>
                <p className="text-[#E8EDE3] text-sm leading-relaxed">
                  {commitment.description}
                </p>
              </motion.div>
            ))}
          </div>
          
          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1650964336599-a6b32f916378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMHBhY2thZ2luZyUyMG5hdHVyYWx8ZW58MXx8fHwxNzYyNTI1ODM4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Sustainable eco-friendly packaging"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Stats Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -top-6 -left-6 bg-white text-[#8B9476] rounded-sm p-6 shadow-xl"
            >
              <div className="text-3xl mb-1">-40%</div>
              <div className="text-xs tracking-wider">EMISIONES CO₂</div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-4 bg-white text-[#8B9476] rounded-sm hover:bg-[#F5F1E8] transition-colors duration-300 shadow-xl"
          >
            Lee nuestro manifiesto
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
