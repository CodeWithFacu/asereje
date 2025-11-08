import { motion } from 'motion/react';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  shop: [
    { name: "Todos los productos", href: "#" },
    { name: "Bestsellers", href: "#" },
    { name: "Sets y kits", href: "#" },
    { name: "Regalos", href: "#" }
  ],
  about: [
    { name: "Nuestra historia", href: "#" },
    { name: "Ingredientes", href: "#" },
    { name: "Sostenibilidad", href: "#" },
    { name: "Blog", href: "#" }
  ],
  help: [
    { name: "Preguntas frecuentes", href: "#" },
    { name: "Envíos y devoluciones", href: "#" },
    { name: "Guía de cuidado", href: "#" },
    { name: "Contacto", href: "#" }
  ]
};

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Mail, href: "#", label: "Email" }
];

export function Footer() {
  return (
    <footer className="bg-[#3D3930] text-white">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-20 border-b border-white/10"
        >
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h3 className="font-serif text-3xl md:text-4xl">
              Únete a nuestra comunidad
            </h3>
            <p className="text-[#C8B8A8] leading-relaxed">
              Recibe consejos exclusivos de skincare, ofertas especiales y 
              acceso anticipado a nuevos productos.
            </p>
            
            {/* Newsletter Form */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-8">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-sm focus:outline-none focus:border-[#8B9476] transition-colors text-white placeholder:text-white/50"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-[#8B9476] rounded-sm hover:bg-[#7A8367] transition-colors duration-300"
              >
                Suscribirse
              </motion.button>
            </div>
            
            <p className="text-xs text-[#C8B8A8]">
              Al suscribirte, recibirás un 15% de descuento en tu primera compra
            </p>
          </div>
        </motion.div>
        
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-serif text-3xl">PURELIA</h2>
            <p className="text-[#C8B8A8] leading-relaxed max-w-sm">
              Skincare natural que honra la belleza auténtica de tu piel. 
              Lujo sostenible, resultados excepcionales.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm text-[#C8B8A8]">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Barcelona, España</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+34 900 123 456</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hola@purelia.com</span>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8B9476] transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
          
          {/* Shop Links */}
          <div>
            <h4 className="mb-6 tracking-widest text-sm">TIENDA</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="text-[#C8B8A8] hover:text-white transition-colors duration-200 inline-block"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* About Links */}
          <div>
            <h4 className="mb-6 tracking-widest text-sm">NOSOTROS</h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="text-[#C8B8A8] hover:text-white transition-colors duration-200 inline-block"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Help Links */}
          <div>
            <h4 className="mb-6 tracking-widest text-sm">AYUDA</h4>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="text-[#C8B8A8] hover:text-white transition-colors duration-200 inline-block"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#C8B8A8]">
          <div>
            © 2025 PURELIA. Todos los derechos reservados.
          </div>
          <div className="flex gap-6">
            <motion.a
              href="#"
              whileHover={{ x: 2 }}
              className="hover:text-white transition-colors duration-200"
            >
              Privacidad
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ x: 2 }}
              className="hover:text-white transition-colors duration-200"
            >
              Términos
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ x: 2 }}
              className="hover:text-white transition-colors duration-200"
            >
              Cookies
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
