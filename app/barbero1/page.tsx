"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Barbero1() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    fecha: '',
    hora: '',
    servicio: 'Corte Clásico'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar la reserva
    console.log('Reserva para Juan Pérez:', formData);
    alert('¡Reserva enviada exitosamente! Te contactaremos pronto.');
    setIsModalOpen(false);
    setFormData({ nombre: '', telefono: '', fecha: '', hora: '', servicio: 'Corte Clásico' });
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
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
        {/* Fondo con efecto parallax */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-black/40"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Imagen del Barbero */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-center"
          >
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-red-500/20 rounded-full blur-3xl scale-110 animate-pulse"></div>
              <Image
                src="/barbero-nuev1.png"
                alt="Juan Pérez"
                width={400}
                height={400}
                className="relative rounded-full object-cover border-4 border-red-500/30 shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Información del Barbero */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-white space-y-6"
          >
            <motion.h1 
              className="text-5xl md:text-6xl font-bold"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Juan <span className="text-red-500">Pérez</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-red-400 font-semibold"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              Especialista en Cortes Clásicos
            </motion.p>
            
            <motion.p 
              className="text-lg text-gray-300 leading-relaxed"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              Con más de 15 años de experiencia, Juan es un maestro en el arte de los cortes clásicos. 
              Su pasión por la barbería tradicional y su atención al detalle lo convierten en el barbero 
              perfecto para quienes buscan elegancia y estilo atemporal.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-semibold text-red-400">Especialidades:</h3>
              <ul className="grid grid-cols-2 gap-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  Cortes Clásicos
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  Pompadour
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  Fade Tradicional
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  Barba Clásica
                </li>
              </ul>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-red-600 to-red-700 px-8 py-3 rounded-full text-white font-semibold shadow-lg hover:shadow-red-500/50 transition-all duration-300"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              Reservar con Juan
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Sección de Experiencia */}
      <section className="py-20 px-6 bg-black/50">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold text-center text-white mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            Mi <span className="text-red-500">Experiencia</span>
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: "15+", label: "Años de Experiencia" },
              { number: "5000+", label: "Clientes Satisfechos" },
              { number: "100%", label: "Dedicación" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-gradient-to-br from-red-900/20 to-black/40 rounded-xl border border-red-500/20"
              >
                <h3 className="text-4xl font-bold text-red-500 mb-2">{stat.number}</h3>
                <p className="text-gray-300">{stat.label}</p>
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
              className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-red-500/30 max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cabecera del Modal */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">
                  Reservar con <span className="text-red-500">Juan Pérez</span>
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
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors"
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
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors"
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
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Hora</label>
                    <select
                      name="hora"
                      value={formData.hora}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors"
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
                  <label className="block text-gray-300 mb-2 font-semibold">Servicio</label>
                  <select
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors"
                  >
                    <option value="Corte Clásico">Corte Clásico</option>
                    <option value="Pompadour">Pompadour</option>
                    <option value="Fade Tradicional">Fade Tradicional</option>
                    <option value="Barba Clásica">Barba Clásica</option>
                    <option value="Corte + Barba">Corte + Barba</option>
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
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg transition-all duration-300 font-semibold"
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
        <p>© 2025 Barber Shop — Juan Pérez, Maestro Barbero</p>
      </footer>
    </main>
  );
}