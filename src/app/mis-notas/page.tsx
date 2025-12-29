"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Calendar, ArrowRight } from "lucide-react";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { propheticPoints } from "@/data/prophetic-points";

// Mock data
const mockNotes = [
  {
    id: "1",
    pointId: 1,
    content: "Este punto me habla de entregar todo a Dios, sin reservas. Debo dejar de lado mis propios planes y confiar completamente en Él. La adoración verdadera viene del sacrificio.",
    updatedAt: "2024-12-28"
  },
  {
    id: "2",
    pointId: 3,
    content: "Como mujer profética, debo fluir en inspiración divina. No reaccionar al entorno sino transformarlo. Mi voz tiene autoridad espiritual.",
    updatedAt: "2024-12-27"
  },
  {
    id: "3",
    pointId: 7,
    content: "Metanoia - cambio de mentalidad. Debo soltar el equipaje del pasado y caminar en la libertad que Cristo me ha dado. Es tiempo de transformación profunda.",
    updatedAt: "2024-12-25"
  }
];

export default function MisNotasPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50">
      <Header isAuthenticated userName="Usuario" />
      
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
              <FileText className="w-8 h-8 text-purple-500" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Mis Notas
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Tus reflexiones personales sobre cada punto profético
            </p>
          </motion.div>

          {/* Notes List */}
          {mockNotes.length > 0 ? (
            <div className="space-y-4">
              {mockNotes.map((note, index) => {
                const point = propheticPoints.find(p => p.id === note.pointId);
                if (!point) return null;

                return (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={`/profecias/${point.slug}`}
                      className="block bg-white rounded-xl p-6 shadow-sm border border-amber-100 hover:shadow-md hover:border-amber-200 transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">{point.icon}</span>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-slate-800 group-hover:text-amber-600 transition-colors">
                              {point.title}
                            </h3>
                            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-amber-500 transition-colors" />
                          </div>
                          
                          <p className="text-slate-600 line-clamp-2 mb-3">
                            {note.content}
                          </p>
                          
                          <div className="flex items-center gap-2 text-sm text-slate-400">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {new Date(note.updatedAt).toLocaleDateString('es-ES', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-12 h-12 text-slate-300" />
              </div>
              <h2 className="text-xl font-semibold text-slate-800 mb-2">
                No tienes notas aún
              </h2>
              <p className="text-slate-600 mb-6">
                Escribe tus reflexiones en cada punto profético para guardarlas aquí
              </p>
              <a
                href="/profecias"
                className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium"
              >
                Comenzar a leer →
              </a>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
