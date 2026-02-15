import { Link } from 'react-router-dom';
import { Mic2, Music, Trophy, Sparkles, Users, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'IA Avanzada',
      description: 'Separación de voces con inteligencia artificial usando Spleeter'
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: 'Miles de Canciones',
      description: 'Biblioteca extensa con canciones en múltiples idiomas'
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Sistema de Puntuación',
      description: 'Análisis de pitch en tiempo real y feedback instantáneo'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Modo Dueto',
      description: 'Canta con amigos en tiempo real (próximamente)'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Progreso y Rankings',
      description: 'Compite con otros usuarios y sube de nivel'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center">
              <Mic2 className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
            Canta con
            <span className="block bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              Inteligencia Artificial
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
            La mejor experiencia de karaoke con separación de voces en tiempo real,
            análisis de pitch y sistema de puntuación profesional.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/songs" className="btn btn-primary text-lg px-8 py-4">
              <Music className="w-6 h-6" />
              Explorar Canciones
            </Link>
            <Link to="/register" className="btn btn-outline text-lg px-8 py-4">
              Comenzar Gratis
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            ¿Por qué Karaoke AI?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-center py-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            ¿Listo para Comenzar?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Únete a miles de usuarios que ya están cantando con IA
          </p>
          <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
            Crear Cuenta Gratis
          </Link>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="text-5xl font-bold mb-2">10,000+</div>
            <div className="text-xl opacity-80">Canciones</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="text-5xl font-bold mb-2">50,000+</div>
            <div className="text-xl opacity-80">Usuarios</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="text-5xl font-bold mb-2">1M+</div>
            <div className="text-xl opacity-80">Grabaciones</div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
