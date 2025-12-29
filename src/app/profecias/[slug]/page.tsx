"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  Share2, 
  Download,
  BookOpen,
  Play,
  Volume2,
  Flame,
  Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { FavoriteButton } from "@/components/favorite-button";
import { NotesEditor } from "@/components/notes-editor";
import { propheticPoints, getPointBySlug } from "@/data/prophetic-points";
import { useState } from "react";

export default function PropheticPointPage() {
  const params = useParams();
  const slug = params.slug as string;
  const point = getPointBySlug(slug);
  
  const [isFavorite, setIsFavorite] = useState(false);
  const [userNote, setUserNote] = useState("");

  if (!point) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-medium text-white mb-4">
            Punto no encontrado
          </h1>
          <Link href="/" className="text-indigo-400 hover:text-indigo-300">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = propheticPoints.findIndex(p => p.slug === slug);
  const prevPoint = currentIndex > 0 ? propheticPoints[currentIndex - 1] : null;
  const nextPoint = currentIndex < propheticPoints.length - 1 ? propheticPoints[currentIndex + 1] : null;

  const handleSaveNote = async (content: string) => {
    // TODO: Guardar en Supabase
    console.log("Saving note:", content);
    setUserNote(content);
  };

  return (
    <div className="min-h-screen bg-[#09090b]">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Link
              href="/#puntos"
              className="inline-flex items-center gap-2 text-zinc-500 hover:text-indigo-400 transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a los 12 puntos
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl overflow-hidden mb-8"
          >
            {/* Hero */}
            <div className="relative h-48 md:h-56 bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-transparent overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <span className="text-indigo-400 text-sm font-medium mb-3 tracking-wider uppercase">
                  Punto {String(point.number).padStart(2, '0')} de 12
                </span>
                <h1 className="text-2xl md:text-4xl text-white mb-2">
                  {point.title}
                </h1>
                <p className="text-indigo-400/80 font-medium">
                  {point.subtitle}
                </p>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center justify-between p-4 border-t border-white/5">
              <div className="flex items-center gap-3">
                <FavoriteButton
                  isFavorite={isFavorite}
                  onToggle={() => setIsFavorite(!isFavorite)}
                  showLabel
                />
                <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-white hover:bg-zinc-800">
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartir
                </Button>
              </div>
              <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-white hover:bg-zinc-800">
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
            </div>
          </motion.div>

          {/* Media Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-2 gap-4 mb-8"
          >
            {/* Video Placeholder */}
            <div className="glass-card rounded-xl aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center mx-auto mb-3">
                  <Play className="w-8 h-8 text-indigo-400" />
                </div>
                <p className="text-sm text-zinc-500">Video próximamente</p>
              </div>
            </div>

            {/* Audio Placeholder */}
            <div className="glass-card rounded-xl p-6 flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center mb-3">
                <Volume2 className="w-6 h-6 text-violet-400" />
              </div>
              <p className="font-medium text-white mb-1">Audio del mensaje</p>
              <p className="text-sm text-zinc-500 mb-4">Profeta Dina Ruta</p>
              <Button className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 rounded-full">
                <Play className="w-4 h-4 mr-2" />
                Reproducir
              </Button>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-6 md:p-8 mb-8"
          >
            <div className="flex items-center gap-2 text-indigo-400 mb-6">
              <BookOpen className="w-5 h-5" />
              <span className="font-medium text-sm tracking-wider uppercase">Contenido del Mensaje</span>
            </div>

            {/* Main Content */}
            <div className="space-y-4">
              {point.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-zinc-300 leading-relaxed font-light">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Bible Verses */}
            <div className="mt-10 pt-8 border-t border-zinc-800">
              <h3 className="text-white mb-6 flex items-center gap-2">
                <Quote className="w-5 h-5 text-indigo-400" />
                <span className="text-sm tracking-wider uppercase">Versículos Bíblicos</span>
              </h3>
              <div className="grid gap-4">
                {point.bible_verses.map((verse, index) => (
                  <div
                    key={index}
                    className="bg-indigo-500/5 rounded-xl p-5 border-l-2 border-indigo-500"
                  >
                    <p className="text-zinc-300 italic mb-3 font-light leading-relaxed">
                      &quot;{verse.text}&quot;
                    </p>
                    <p className="text-indigo-400 font-medium text-sm">
                      {verse.reference}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Declarations */}
            <div className="mt-10 pt-8 border-t border-zinc-800">
              <h3 className="text-white mb-6 flex items-center gap-2">
                <Flame className="w-5 h-5 text-violet-400" />
                <span className="text-sm tracking-wider uppercase">Declaraciones Proféticas</span>
              </h3>
              <div className="bg-gradient-to-br from-violet-500/10 to-indigo-500/5 rounded-xl p-6 border border-violet-500/20">
                <ul className="space-y-4">
                  {point.declarations.map((declaration, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-violet-400 text-xs">{index + 1}</span>
                      </span>
                      <span className="text-zinc-300 font-light">{declaration}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Notes Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-2xl p-6 md:p-8 mb-8"
          >
            <h3 className="text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              <span className="text-sm tracking-wider uppercase">Mis Notas Personales</span>
            </h3>
            <NotesEditor
              initialContent={userNote}
              onSave={handleSaveNote}
              placeholder="Escribe tu reflexión personal sobre este punto profético..."
            />
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between gap-4"
          >
            {prevPoint ? (
              <Link
                href={`/profecias/${prevPoint.slug}`}
                className="flex-1 flex items-center gap-3 p-4 rounded-xl glass-card hover:glow transition-all group"
              >
                <ArrowLeft className="w-5 h-5 text-zinc-500 group-hover:text-indigo-400 transition-colors" />
                <div className="text-left">
                  <p className="text-xs text-zinc-500">Anterior</p>
                  <p className="font-medium text-white group-hover:text-indigo-400 transition-colors text-sm">
                    {prevPoint.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

            {nextPoint ? (
              <Link
                href={`/profecias/${nextPoint.slug}`}
                className="flex-1 flex items-center justify-end gap-3 p-4 rounded-xl glass-card hover:glow transition-all group"
              >
                <div className="text-right">
                  <p className="text-xs text-zinc-500">Siguiente</p>
                  <p className="font-medium text-white group-hover:text-indigo-400 transition-colors text-sm">
                    {nextPoint.title}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-zinc-500 group-hover:text-indigo-400 transition-colors" />
              </Link>
            ) : (
              <div className="flex-1" />
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
