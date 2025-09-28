"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Barbero2() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    fecha: '',
    hora: '',
    servicio: 'Corte Moderno'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reserva para Camilo Hernandez:', formData);
    alert('¡Reserva enviada exitosamente! Te contactaremos pronto.');
    setIsModalOpen(false);
    setFormData({ nombre: '', telefono: '', fecha: '', hora: '', servicio: 'Corte Moderno' });
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-red-950 to-black">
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
        {/* Partículas de fondo */}
        <div className="absolute inset-0">
          {[
            { left: 10, top: 15 }, { left: 90, top: 25 }, { left: 30, top: 70 },
            { left: 70, top: 35 }, { left: 50, top: 85 }, { left: 20, top: 45 },
            { left: 80, top: 55 }, { left: 40, top: 15 }, { left: 60, top: 75 },
            { left: 15, top: 60 }, { left: 85, top: 40 }, { left: 35, top: 20 },
            { left: 65, top: 80 }, { left: 25, top: 30 }, { left: 75, top: 65 },
            { left: 45, top: 50 }, { left: 55, top: 10 }, { left: 5, top: 90 },
            { left: 95, top: 45 }, { left: 12, top: 78 }, { left: 88, top: 18 },
            { left: 32, top: 58 }, { left: 68, top: 38 }, { left: 52, top: 88 },
            { left: 22, top: 25 }, { left: 78, top: 75 }, { left: 42, top: 35 },
            { left: 62, top: 65 }, { left: 8, top: 55 }, { left: 92, top: 85 }
          ].map((particle, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-red-500/30 rounded-full"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
              }}
              animate={{
                y: [-20, -60],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Información del Barbero */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-white space-y-6"
          >
            <motion.h1 
              className="text-5xl md:text-6xl font-bold"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Camilo <span className="text-red-500">Hernandez</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-red-400 font-semibold"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Cortes Modernos y Personalizados
            </motion.p>
            
            <motion.p 
              className="text-lg text-gray-300 leading-relaxed"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              Camilo es la definición de innovación en la barbería moderna. Con un ojo para las tendencias 
              y una técnica impecable, transforma cada corte en una obra de arte personalizada que refleja 
              la personalidad única de cada cliente.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-semibold text-red-400">Especialidades:</h3>
              <ul className="grid grid-cols-2 gap-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  Cortes Modernos
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  Undercut
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  Degradados
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  Diseños Creativos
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
              transition={{ delay: 1.3 }}
            >
              Reservar con Camilo
            </motion.button>
          </motion.div>

          {/* Imagen del Barbero */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-center relative"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-110"
            ></motion.div>
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-purple-500/20 rounded-full blur-3xl scale-110 animate-pulse"></div>
              <Image
                src="/barbero-nuev2.png"
                alt="Camilo Hernandez"
                width={400}
                height={400}
                className="relative rounded-full object-cover border-4 border-red-500/30 shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Sección de Portfolio */}
      <section className="py-20 px-6 bg-black/60">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl font-bold text-center text-white mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            Estilo <span className="text-red-500">Moderno</span>
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Fade Moderno", description: "Degradados perfectos" },
              { title: "Undercut", description: "Estilo urbano actual" },
              { title: "Texturas", description: "Acabados únicos" },
              { title: "Tendencias", description: "Siempre actualizado" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="p-6 bg-gradient-to-br from-red-900/30 to-purple-900/20 rounded-xl border border-red-500/20 backdrop-blur-sm"
              >
                <h3 className="text-xl font-bold text-red-400 mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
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
              className="bg-gradient-to-br from-slate-900 to-red-950 p-8 rounded-2xl border border-red-500/30 max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cabecera del Modal */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">
                  Reservar con <span className="text-red-500">Camilo</span>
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
                    <option value="Corte Moderno">Corte Moderno</option>
                    <option value="Undercut">Undercut</option>
                    <option value="Degradados">Degradados</option>
                    <option value="Diseños Creativos">Diseños Creativos</option>
                    <option value="Corte + Barba Moderna">Corte + Barba Moderna</option>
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
        <p>© 2025 Barber Shop — Camilo Hernandez, Innovación y Estilo</p>
      </footer>
    </main>
  );
}