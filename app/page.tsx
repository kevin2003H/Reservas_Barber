"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const barbers = [
    { src: "/barbero-nuev1.png", name: "Juan Pérez", desc: "Especialista en cortes clásicos", route: "/barbero1" },
    { src: "/barbero-nuev2.png", name: "Camilo Hernandez", desc: "Cortes modernos y personalizados", route: "/barbero2" },
    { src: "/barbero-nuev3.png", name: "David Orozco", desc: "Experto en barba y afeitado premium", route: "/barbero3" },
  ];

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-black shadow fixed w-full top-0 left-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo + Nombre */}
          <div className="flex items-center space-x-2">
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
          </div>

          {/* Menú */}
          <ul className="hidden sm:flex space-x-6 text-white">
            <li><a href="#inicio" className="hover:text-red-600">Inicio</a></li>
            <li><a href="#barberos" className="hover:text-red-600">Barberos</a></li>
            <li><a href="#contacto" className="hover:text-red-600">Contacto</a></li>
          </ul>
        </div>
      </nav>

     {/* Hero Section con efectos llamativos */}
<motion.section
  id="inicio"
  className="relative h-screen flex items-center justify-center overflow-hidden px-6 pt-20"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
  style={{
    backgroundImage: "url('/mirada-barbero.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    backgroundRepeat: "no-repeat"
  }}
>
  {/* Efecto de zoom inicial en el fondo */}
  <motion.div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('/mirada-barbero.png')",
      backgroundAttachment: "fixed"
    }}
    initial={{ scale: 1.2, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 3, ease: "easeOut" }}
  />

  {/* Capa semitransparente animada */}
  <motion.div 
    className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-red-900/30" 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 2, delay: 0.5 }}
  />

  {/* Efectos de partículas flotantes */}
  <div className="absolute inset-0 overflow-hidden">
    {[
      { left: 15, top: 25 }, { left: 85, top: 45 }, { left: 30, top: 75 },
      { left: 70, top: 15 }, { left: 45, top: 85 }, { left: 20, top: 55 },
      { left: 80, top: 35 }, { left: 55, top: 65 }, { left: 10, top: 90 },
      { left: 90, top: 20 }, { left: 35, top: 40 }, { left: 65, top: 80 },
      { left: 25, top: 10 }, { left: 75, top: 70 }, { left: 40, top: 30 },
      { left: 60, top: 60 }, { left: 5, top: 50 }, { left: 95, top: 5 },
      { left: 50, top: 95 }, { left: 15, top: 70 }
    ].map((particle, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-red-500/20 rounded-full"
        style={{
          left: `${particle.left}%`,
          top: `${particle.top}%`,
        }}
        animate={{
          y: [-20, -100],
          opacity: [0, 1, 0],
          scale: [0, 1, 0]
        }}
        transition={{
          duration: 3 + (i % 3),
          repeat: Infinity,
          delay: i * 0.15,
          ease: "easeOut"
        }}
      />
    ))}
  </div>

  {/* Contenido (texto) con animaciones */}
  <motion.div 
    className="relative z-10 text-center px-4"
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 1, delay: 1, ease: "easeOut" }}
  >
    <motion.h1 
      className="text-4xl sm:text-5xl font-bold text-white mb-4"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1, delay: 1.2, ease: "backOut" }}
      whileHover={{ scale: 1.05 }}
    >
      Bienvenido a{" "}
      <motion.span 
        className="text-red-600"
        initial={{ color: "#ffffff" }}
        animate={{ color: "#dc2626" }}
        transition={{ duration: 0.8, delay: 1.8 }}
        whileHover={{ 
          textShadow: "0 0 20px #dc2626",
          transition: { duration: 0.3 }
        }}
      >
        Barber Shop
      </motion.span>
    </motion.h1>
    
    <motion.p 
      className="text-lg text-gray-200 max-w-lg mx-auto"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
    >
      Reserva tu cita en línea y disfruta de una experiencia única en nuestra barbería.
    </motion.p>
  </motion.div>

  {/* Efecto de brillo que se mueve */}
  <motion.div
    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
    animate={{
      x: ["-100%", "100%"],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      repeatDelay: 6,
      ease: "easeInOut"
    }}
  />
</motion.section>


      {/* Barberos Section con efectos espectaculares */}
      <motion.section
        id="barberos"
        className="relative py-20 px-6 bg-white overflow-hidden z-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        style={{
          backgroundImage: "url('/barberia.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          marginTop: "-1px"
        }}
      >
        {/* Efecto de zoom en el fondo al entrar */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/barberia.png')",
            backgroundAttachment: "fixed"
          }}
          initial={{ scale: 1.1, opacity: 0.3 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        />

        {/* Overlay con gradiente animado */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/90 to-gray-100/95"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          viewport={{ once: true, amount: 0.2 }}
        />

        {/* Partículas flotantes específicas para barberos */}
        <div className="absolute inset-0 overflow-hidden">
          {[
            { left: 12, top: 18 }, { left: 88, top: 35 }, { left: 25, top: 65 },
            { left: 75, top: 25 }, { left: 40, top: 80 }, { left: 15, top: 45 },
            { left: 85, top: 55 }, { left: 50, top: 15 }, { left: 30, top: 90 },
            { left: 70, top: 40 }, { left: 22, top: 70 }, { left: 78, top: 20 },
            { left: 45, top: 50 }, { left: 65, top: 75 }, { left: 35, top: 30 }
          ].map((particle, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-red-600/10 rounded-full"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ 
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [-50, -150]
              }}
              transition={{
                duration: 4 + (i % 2),
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
            />
          ))}
        </div>

        {/* Título de la sección con animación */}
        <motion.div 
          className="relative z-10 text-center mb-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 
            className="text-4xl font-bold text-gray-900 mb-4"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease: "backOut" }}
            viewport={{ once: true }}
          >
            Nuestros <motion.span 
              className="text-red-600"
              initial={{ color: "#111827" }}
              whileInView={{ color: "#dc2626" }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
            >
              Barberos
            </motion.span>
          </motion.h2>
          <motion.p 
            className="text-gray-700 text-lg max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            viewport={{ once: true }}
          >
            Conoce a nuestro equipo de profesionales especializados en el arte del corte y cuidado masculino
          </motion.p>
        </motion.div>

        {/* Grid de barberos */}
        <div className="relative z-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {barbers.map((b, i) => (
          <Link key={b.name} href={b.route}>
            <motion.div
              initial={{ opacity: 0, y: 150 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1, 
                delay: i * 0.3, 
                ease: [0.25, 0.46, 0.45, 0.94] // Curva de animación suave
              }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ 
                y: -15, 
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="relative bg-gradient-to-tr from-red-800 via-red-900 to-black p-6 rounded-2xl shadow-lg text-center transform transition-all duration-500 hover:shadow-2xl hover:shadow-red-500/30 overflow-visible group cursor-pointer"
            >
              {/* Imagen con efecto sobresaliente mejorado */}
              <div className="relative flex justify-center mb-4">
                <motion.div
                  whileHover={{ 
                    scale: 1.35, 
                    y: -30,
                    rotateY: 10,
                    transition: { 
                      type: "spring", 
                      stiffness: 300, 
                      damping: 20 
                    }
                  }}
                  className="relative z-10 transform-gpu"
                >
                  <div className="relative">
                    {/* Efecto de resplandor detrás de la imagen */}
                    <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/20 rounded-xl blur-xl transition-all duration-500 transform scale-110"></div>
                    
                    <Image
                      src={b.src}
                      alt={b.name}
                      width={300}
                      height={300}
                      className="mx-auto rounded-xl object-cover filter grayscale hover:grayscale-0 transition-all duration-500 hover:brightness-110 hover:contrast-110 hover:saturate-150 relative z-10 border-2 border-transparent hover:border-red-500/50"
                    />
                    
                    {/* Overlay de brillo en hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/0 group-hover:to-white/10 rounded-xl transition-all duration-500"></div>
                  </div>
                </motion.div>
              </div>

              {/* Texto con animación */}
              <motion.div
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
                className="relative z-0"
              >
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-red-300 transition-colors duration-300">
                  {b.name}
                </h3>
                <p className="text-gray-300 group-hover:text-gray-100 transition-colors duration-300 mb-3">
                  {b.desc}
                </p>
                
                {/* Indicador visual de que es clickeable */}
                <div className="inline-flex items-center text-red-400 group-hover:text-red-300 transition-colors duration-300">
                  <span className="text-sm font-medium">Ver perfil</span>
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </motion.div>
              
              {/* Efecto de borde brillante en hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-red-500/30 transition-all duration-500"></div>
            </motion.div>
          </Link>
        ))}
        </div>

        {/* Efecto de brillo que cruza la sección */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent skew-x-12"
          initial={{ x: "-100%" }}
          whileInView={{ x: "100%" }}
          transition={{
            duration: 3,
            delay: 1.5,
            ease: "easeInOut"
          }}
          viewport={{ once: true }}
        />
      </motion.section>

      {/* Contacto */}
      <section id="contacto" className="py-20 px-6 bg-black">
        <h2 className="text-3xl font-bold text-center ttext-white mb-8">
          Contáctanos
        </h2>
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-8">
          <div>
            <p className="mb-2"><strong>Dirección:</strong> Calle 123, Ciudad</p>
            <p className="mb-2"><strong>Teléfono:</strong> +57 300 000 0000</p>
            <p className="mb-2"><strong>Email:</strong> contacto@barbershop.com</p>
          </div>
          <iframe
            className="w-full h-64 rounded-2xl shadow"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.687678779578!2d-74.08175!3d4.60971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9a4b1a8e9d6f%3A0x7c0e5eaf2e46f9d3!2sBogotá!5e0!3m2!1ses!2sco!4v1678745123456"
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-6 text-center text-gray-500 border-t">
        © 2025 Barber Shop — Todos los derechos reservados
      </footer>
    </main>
  );
}
