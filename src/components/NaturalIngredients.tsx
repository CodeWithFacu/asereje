import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Leaf, Droplets, Sparkles } from 'lucide-react';

const ingredients = [
  {
    id: 1,
    name: "Aloe Vera",
    benefit: "Hidratación profunda",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1684913127590-54e08d09a34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbG9lJTIwdmVyYSUyMHBsYW50fGVufDF8fHx8MTc2MjYwMDc5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Calma y regenera la piel naturalmente"
  },
  {
    id: 2,
    name: "Té Verde",
    benefit: "Antioxidante potente",
    icon: Leaf,
    image: "https://images.unsplash.com/photo-1602943543714-cf535b048440?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHRlYSUyMGxlYXZlc3xlbnwxfHx8fDE3NjI2MDg1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Protege contra el envejecimiento prematuro"
  },
  {
    id: 3,
    name: "Manzanilla",
    benefit: "Efecto calmante",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1755279563308-00a85cf5c107?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtb21pbGUlMjBmbG93ZXJzJTIwY2xvc2V8ZW58MXx8fHwxNzYyNjE3MjM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Reduce rojeces y sensibilidad"
  }
];

export function NaturalIngredients() {
  return (
    <section className="py-32 bg-[#FEFDFB]">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl shadow-[#8B9476]/15">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759015558547-96b386c6e847?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3RhbmljYWwlMjBpbmdyZWRpZW50cyUyMGhlcmJzfGVufDF8fHx8MTc2MjUyOTk3NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Natural botanical ingredients"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-8 -right-8 bg-[#8B9476] text-white rounded-full w-40 h-40 flex flex-col items-center justify-center shadow-xl"
            >
              <span className="text-4xl">100%</span>
              <span className="text-xs tracking-wider mt-1">NATURAL</span>
            </motion.div>
          </motion.div>
          
          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <span className="text-[#8B9476] tracking-widest">INGREDIENTES PUROS</span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#3D3930] leading-tight">
                De la naturaleza a tu piel
              </h2>
              <p className="text-[#6B6558] text-lg leading-relaxed">
                Seleccionamos cada ingrediente con el máximo cuidado. Sin 
                compromisos, sin químicos agresivos, solo lo mejor que la 
                naturaleza puede ofrecer.
              </p>
            </div>
            
            {/* Ingredients List */}
            <div className="space-y-6">
              {ingredients.map((ingredient, index) => (
                <motion.div
                  key={ingredient.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ x: 8 }}
                  className="flex gap-6 items-start group cursor-pointer"
                >
                  {/* Ingredient Image */}
                  <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 shadow-md">
                    <ImageWithFallback
                      src={ingredient.image}
                      alt={ingredient.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Ingredient Info */}
                  <div className="flex-1 space-y-1 pt-1">
                    <div className="flex items-center gap-3">
                      <ingredient.icon className="w-4 h-4 text-[#8B9476]" />
                      <h3 className="font-serif text-xl text-[#3D3930]">
                        {ingredient.name}
                      </h3>
                    </div>
                    <p className="text-[#8B9476]">
                      {ingredient.benefit}
                    </p>
                    <p className="text-[#6B6558]">
                      {ingredient.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-[#8B9476] text-white rounded-sm hover:bg-[#7A8367] transition-colors duration-300 shadow-lg shadow-[#8B9476]/20"
            >
              Descubre todos los ingredientes
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
