import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "María González",
    role: "Verificado",
    rating: 5,
    text: "He probado muchas marcas de lujo, pero ninguna se compara con PURELIA. Mi piel nunca se había sentido tan radiante y saludable. Los ingredientes naturales realmente hacen la diferencia.",
    product: "Serum Iluminador"
  },
  {
    id: 2,
    name: "Carmen Ruiz",
    role: "Verificado",
    rating: 5,
    text: "Como alguien con piel sensible, encontrar productos que funcionen es un desafío. PURELIA superó todas mis expectativas. Cero irritación, resultados visibles desde la primera semana.",
    product: "Crema Hidratante"
  },
  {
    id: 3,
    name: "Laura Martín",
    role: "Verificado",
    rating: 5,
    text: "La experiencia completa es excepcional, desde el empaque minimalista hasta la textura sedosa de cada producto. Es lujo consciente en su máxima expresión. ¡Totalmente recomendado!",
    product: "Aceite Facial"
  }
];

export function Testimonials() {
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
          <span className="text-[#8B9476] tracking-widest">TESTIMONIOS</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#3D3930]">
            Historias reales, resultados reales
          </h2>
          <p className="text-[#6B6558] leading-relaxed">
            Miles de personas han transformado su piel con PURELIA. 
            Lee lo que dicen nuestros clientes.
          </p>
        </motion.div>
        
        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-sm shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#8B9476] text-[#8B9476]" />
                ))}
              </div>
              
              {/* Testimonial Text */}
              <p className="text-[#3D3930] mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              {/* Product Tag */}
              <div className="mb-4 pb-4 border-b border-[#C8B8A8]/30">
                <span className="text-xs text-[#8B9476] tracking-wider">
                  PRODUCTO: {testimonial.product}
                </span>
              </div>
              
              {/* Author Info */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#8B9476]/10 flex items-center justify-center">
                  <span className="text-[#8B9476]">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-[#3D3930]">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-[#6B6558]">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-12 pt-12 border-t border-[#C8B8A8]/30"
        >
          <div className="text-center">
            <div className="text-3xl text-[#3D3930] mb-2">4.9/5</div>
            <div className="text-sm text-[#6B6558] tracking-wider">VALORACIÓN MEDIA</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-[#3D3930] mb-2">12,500+</div>
            <div className="text-sm text-[#6B6558] tracking-wider">RESEÑAS</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-[#3D3930] mb-2">98%</div>
            <div className="text-sm text-[#6B6558] tracking-wider">LO RECOMIENDAN</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
