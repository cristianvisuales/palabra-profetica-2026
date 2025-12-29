"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ChevronDown, 
  Play, 
  Check, 
  BookOpen,
  Heart,
  FileText,
  Users,
  Sparkles,
  ArrowRight,
  Flame,
  Crown,
  Zap,
  Shield,
  Gift,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { propheticPoints } from "@/data/prophetic-points";

// Icon mapping for prophetic points
const pointIcons: Record<number, React.ReactNode> = {
  1: <Flame className="w-6 h-6" />,
  2: <Shield className="w-6 h-6" />,
  3: <Crown className="w-6 h-6" />,
  4: <Gift className="w-6 h-6" />,
  5: <Sparkles className="w-6 h-6" />,
  6: <Zap className="w-6 h-6" />,
  7: <BookOpen className="w-6 h-6" />,
  8: <Star className="w-6 h-6" />,
  9: <Users className="w-6 h-6" />,
  10: <Heart className="w-6 h-6" />,
  11: <Shield className="w-6 h-6" />,
  12: <Crown className="w-6 h-6" />,
};

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] noise">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://fotoenfocada-market-media.s3.us-east-2.amazonaws.com/frontend/Hero.jpg"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60" />
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/80 via-transparent to-[#09090b]" />
        </div>
        
        {/* Additional effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass-light px-4 py-2 rounded-full text-sm mb-8"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-zinc-300">Alumbramiento Profético 2026</span>
            </motion.div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-[1.1] font-serif">
              <span className="block text-white font-light italic">Todo lo que la tierra</span>
              <span className="block gradient-text font-medium my-2">
                retuvo, hoy el cielo
              </span>
              <span className="block text-white font-light italic">lo libera</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-4 font-light">
              Año de{" "}
              <span className="text-indigo-400">Cumplimiento</span>,{" "}
              <span className="text-violet-400">Gracia</span> y{" "}
              <span className="text-blue-400">Provisión</span>
            </p>

            <p className="text-zinc-500 mb-10">
              Ministerio Jesucristo Fuente de Vida · Profeta Dina Ruta
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white px-8 py-6 text-base rounded-full glow"
                asChild
              >
                <Link href="/registro">
                  Acceder a los 12 Puntos
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-zinc-700 text-zinc-300 hover:bg-zinc-800/50 px-8 py-6 text-base rounded-full"
                asChild
              >
                <Link href="#puntos">
                  <Play className="w-4 h-4 mr-2" />
                  Explorar contenido
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-zinc-600"
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-indigo-400 text-sm font-medium tracking-wider uppercase mb-3">Contenido Exclusivo</p>
            <h2 className="text-3xl md:text-4xl text-white mb-4">
              ¿Qué incluye la Palabra Profética?
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto font-light">
              Accede a contenido que transformará tu vida espiritual
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <BookOpen className="w-6 h-6" />,
                title: "12 Puntos Proféticos",
                description: "Contenido completo con versículos y declaraciones"
              },
              {
                icon: <Play className="w-6 h-6" />,
                title: "Videos y Audios",
                description: "Material multimedia para profundizar"
              },
              {
                icon: <FileText className="w-6 h-6" />,
                title: "Notas Personales",
                description: "Guarda tus reflexiones privadas"
              },
              {
                icon: <Heart className="w-6 h-6" />,
                title: "Favoritos",
                description: "Acceso rápido a tu contenido"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl hover:glow transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-500 text-sm font-light">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Section - Los 12 Puntos */}
      <section id="puntos" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-violet-400 text-sm font-medium tracking-wider uppercase mb-3">Revelación Divina</p>
            <h2 className="text-3xl md:text-4xl text-white mb-4">
              Los 12 Puntos Proféticos
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto font-light">
              Cada punto es una palabra de Dios para este 2026
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {propheticPoints.map((point, index) => (
              <Link key={point.id} href={`/profecias/${point.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative glass-card rounded-xl overflow-hidden transition-all duration-500 cursor-pointer hover:shadow-[0_0_30px_rgba(129,140,248,0.3)] hover:border-indigo-500/50"
                >
                  {/* Card Header */}
                  <div className="h-20 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-transparent relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-indigo-400/80 group-hover:scale-110 transition-transform duration-500">
                      {pointIcons[point.number]}
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="text-zinc-500 text-xs font-medium">{String(point.number).padStart(2, '0')}</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-4">
                    <h3 className="font-medium text-white mb-1 line-clamp-1 group-hover:text-indigo-400 transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-indigo-400/70 text-xs font-medium mb-2">
                      {point.subtitle}
                    </p>
                    <p className="text-zinc-500 text-sm line-clamp-2 font-light">
                      {point.description}
                    </p>
                  </div>

                  {/* Hover indicator */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-4 h-4 text-indigo-400" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 rounded-full px-8 glow"
              asChild
            >
              <Link href="/registro">
                Acceder a Todo el Contenido
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-indigo-400 text-sm font-medium tracking-wider uppercase mb-3">Membresía</p>
            <h2 className="text-3xl md:text-4xl text-white mb-4">
              Suscripción Premium
            </h2>
            <p className="text-zinc-400 font-light">
              Acceso completo a todo el contenido profético
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden glow-lg"
          >
            {/* Decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-500/10 rounded-full blur-[80px]" />

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Crown className="w-5 h-5 text-indigo-400" />
                <span className="text-indigo-400 font-medium text-sm tracking-wider uppercase">Plan Premium</span>
              </div>

              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl md:text-6xl font-light text-white">$XX</span>
                  <span className="text-zinc-500">/mes</span>
                </div>
                <p className="text-zinc-500 mt-2 text-sm">o $XXX/año (ahorra 2 meses)</p>
              </div>

              <div className="grid md:grid-cols-2 gap-3 mb-8">
                {[
                  "Acceso a los 12 Puntos Proféticos",
                  "Videos y audios exclusivos",
                  "Notas personales ilimitadas",
                  "Favoritos y progreso guardado",
                  "Descarga de PDFs",
                  "Acceso al blog premium",
                  "Nuevos contenidos mensuales",
                  "Soporte prioritario"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-indigo-400" />
                    </div>
                    <span className="text-zinc-400 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white px-12 py-6 text-base rounded-full glow"
                  asChild
                >
                  <Link href="/registro">
                    Comenzar Ahora
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <p className="text-zinc-600 text-sm mt-4">
                  Cancela cuando quieras · Sin compromisos
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-violet-400 text-sm font-medium tracking-wider uppercase mb-3">Testimonios</p>
            <h2 className="text-3xl md:text-4xl text-white mb-4">
              Vidas Transformadas
            </h2>
            <p className="text-zinc-400 font-light">
              Experiencias reales de nuestra comunidad
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "María G.",
                text: "La palabra profética del 2025 se cumplió en mi vida de manera sobrenatural. Este año espero con fe lo que Dios tiene preparado.",
                location: "Buenos Aires"
              },
              {
                name: "Carlos R.",
                text: "El punto sobre los hombres me impactó profundamente. Dios despertó en mí un nuevo propósito y valentía.",
                location: "Córdoba"
              },
              {
                name: "Ana L.",
                text: "Como mujer profética, el mensaje Nabiyah activó dones que estaban dormidos. Gloria a Dios por esta palabra.",
                location: "Mendoza"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-indigo-400 fill-indigo-400" />
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 font-light leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">{testimonial.name}</p>
                    <p className="text-xs text-zinc-500">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-indigo-500/10" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl text-white mb-6 leading-tight">
              ¿Listo para recibir tu
              <span className="gradient-text block">palabra profética?</span>
            </h2>
            <p className="text-xl text-zinc-400 mb-10 font-light">
              2026 es tu año de cumplimiento, gracia y provisión
            </p>
            <Button
              size="lg"
              className="bg-white text-zinc-900 hover:bg-zinc-100 px-12 py-6 text-base rounded-full"
              asChild
            >
              <Link href="/registro">
                Suscribirse Ahora
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
