"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Barbero3() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    fecha: '',
    hora: '',
    servicio: 'Afeitado Premium'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reserva para David Orozco:', formData);
    alert('¡Reserva enviada exitosamente! Te contactaremos pronto.');
    setIsModalOpen(false);
    setFormData({ nombre: '', telefono: '', fecha: '', hora: '', servicio: 'Afeitado Premium' });
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-950 via-red-950 to-black">
      {/* Navbar */}
      <nav className="bg-black/80 backdrop-blur-sm shadow fixed w-full top-0 left-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2 hover:scale-105 transition-transform">
            <Image
              src="/barber logo.png"
              alt="Logo Barber Shop"
              width={40}
              height={40}
              className="rounded-full"
            />
            <h2 className="text-xl font-bold text-white">
              Barber<span className="text-red-600"> Shop</span>
            </h2>
          </Link>

          <div className="flex items-center space-x-6">
            <Link href="/" className="text-white hover:text-red-600 transition-colors">
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section del Barbero */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Efecto de resplandor dorado */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/30 via-red-900/20 to-black/60"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-3 gap-12 items-center">
          {/* Imagen del Barbero - Centrada y destacada */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-1 text-center"
          >
            <div className="relative inline-block">
              {/* Anillos dorados giratorios */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-amber-500/40 rounded-full scale-110"
              ></motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-red-500/30 rounded-full scale-125"
              ></motion.div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-red-500/20 to-amber-500/20 rounded-full blur-3xl scale-110 animate-pulse"></div>
              <Image
                src="/barbero-nuev3.png"
                alt="David Orozco"
                width={450}
                height={450}
                className="relative rounded-full object-cover border-4 border-amber-500/40 shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Información del Barbero */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="lg:col-span-2 text-white space-y-6"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              David <span className="text-amber-400">Orozco</span>
            </motion.h1>
            
            <motion.p 
              className="text-2xl text-amber-400 font-semibold"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              Maestro del Afeitado Premium
            </motion.p>
            
            <motion.p 
              className="text-lg text-gray-300 leading-relaxed max-w-3xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              David es un artista del afeitado tradicional y cuidado de la barba. Con técnicas heredadas 
              de generaciones de barberos y productos premium, ofrece una experiencia de afeitado que 
              combina lujo, tradición y relajación total.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="grid md:grid-cols-2 gap-6"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-amber-400">Servicios Premium:</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
                    Afeitado Tradicional
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
                    Cuidado de Barba
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
                    Tratamientos Faciales
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-amber-400">Productos:</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
                    Aceites Naturales
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
                    Bálsamos Premium
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
                    Toallas Calientes
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-amber-600 to-red-600 px-8 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-amber-500/50 transition-all duration-300"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              Reservar Experiencia Premium
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Sección de Experiencia Premium */}
      <section className="py-20 px-6 bg-black/70">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold text-center text-white mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            Experiencia <span className="text-amber-400">Premium</span>
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: "🏆", 
                title: "Técnica Tradicional", 
                description: "Afeitado con navaja tradicional y técnicas ancestrales"
              },
              { 
                icon: "💎", 
                title: "Productos Premium", 
                description: "Solo los mejores aceites y bálsamos para tu barba"
              },
              { 
                icon: "🎯", 
                title: "Experiencia Única", 
                description: "Relajación total con toallas calientes y masajes"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="text-center p-8 bg-gradient-to-br from-amber-900/30 to-red-900/20 rounded-xl border border-amber-500/20 backdrop-blur-sm"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-amber-400 mb-4">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Reservas */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              className="bg-gradient-to-br from-amber-950 to-red-950 p-8 rounded-2xl border border-amber-500/30 max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cabecera del Modal */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">
                  Reservar con <span className="text-amber-400">David</span>
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-white text-2xl transition-colors"
                >
                  ×
                </button>
              </div>

              {/* Formulario */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">Nombre Completo</label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-amber-500 focus:outline-none transition-colors"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">Teléfono</label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-amber-500 focus:outline-none transition-colors"
                    placeholder="Tu número de teléfono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Fecha</label>
                    <input
                      type="date"
                      name="fecha"
                      value={formData.fecha}
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Hora</label>
                    <select
                      name="hora"
                      value={formData.hora}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-amber-500 focus:outline-none transition-colors"
                    >
                      <option value="">Selecciona hora</option>
                      <option value="09:00">09:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                      <option value="17:00">05:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">Servicio Premium</label>
                  <select
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-amber-500 focus:outline-none transition-colors"
                  >
                    <option value="Afeitado Premium">Afeitado Premium</option>
                    <option value="Cuidado de Barba Completo">Cuidado de Barba Completo</option>
                    <option value="Tratamiento Facial">Tratamiento Facial</option>
                    <option value="Experiencia Completa">Experiencia Completa</option>
                    <option value="Mantenimiento de Barba">Mantenimiento de Barba</option>
                  </select>
                </div>

                {/* Botones */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-600 to-red-600 hover:from-amber-700 hover:to-red-700 text-white rounded-lg transition-all duration-300 font-semibold"
                  >
                    Confirmar Reserva
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-black py-6 text-center text-gray-400 border-t border-gray-800">
        <p>© 2025 Barber Shop — David Orozco, Maestro del Afeitado Premium</p>
      </footer>
    </main>
  );
}