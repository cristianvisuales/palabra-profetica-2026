"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Heart, FileText, TrendingUp } from "lucide-react";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { PropheticCard } from "@/components/prophetic-card";
import { ProgressBar } from "@/components/progress-bar";
import { propheticPoints } from "@/data/prophetic-points";

// Mock data - esto vendrá de Supabase
const mockUserData = {
  name: "Usuario",
  completedPoints: [1, 2, 3],
  favorites: [3, 7],
  recentNotes: [
    { pointId: 3, preview: "Esta palabra me impactó profundamente...", date: "Hace 2 días" },
    { pointId: 1, preview: "Debo entregar todo a Dios...", date: "Hace 5 días" },
  ]
};

export default function DashboardPage() {
  const completedCount = mockUserData.completedPoints.length;
  const totalPoints = propheticPoints.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50">
      <Header isAuthenticated userName={mockUserData.name} />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
              Bienvenido, {mockUserData.name} 👋
            </h1>
            <p className="text-slate-600">
              Continúa explorando la Palabra Profética 2026
            </p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              {
                icon: <BookOpen className="w-6 h-6" />,
                label: "Puntos Completados",
                value: `${completedCount}/${totalPoints}`,
                color: "bg-blue-500"
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                label: "Progreso",
                value: `${Math.round((completedCount / totalPoints) * 100)}%`,
                color: "bg-green-500"
              },
              {
                icon: <Heart className="w-6 h-6" />,
                label: "Favoritos",
                value: mockUserData.favorites.length.toString(),
                color: "bg-red-500"
              },
              {
                icon: <FileText className="w-6 h-6" />,
                label: "Notas",
                value: mockUserData.recentNotes.length.toString(),
                color: "bg-purple-500"
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-5 shadow-sm border border-amber-100"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white`}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-amber-100 mb-8"
          >
            <ProgressBar current={completedCount} total={totalPoints} size="lg" />
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Prophetic Points Grid */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800">
                  Los 12 Puntos Proféticos
                </h2>
                <Link
                  href="/profecias"
                  className="text-amber-600 hover:text-amber-700 text-sm font-medium"
                >
                  Ver todos →
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {propheticPoints.slice(0, 6).map((point, index) => (
                  <PropheticCard
                    key={point.id}
                    point={point}
                    isCompleted={mockUserData.completedPoints.includes(point.id)}
                    isFavorite={mockUserData.favorites.includes(point.id)}
                    index={index}
                  />
                ))}
              </div>

              <div className="mt-6 text-center">
                <Link
                  href="/profecias"
                  className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium"
                >
                  Ver los 12 puntos completos →
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Favorites */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl p-5 shadow-sm border border-amber-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    Mis Favoritos
                  </h3>
                  <Link
                    href="/favoritos"
                    className="text-amber-600 hover:text-amber-700 text-sm"
                  >
                    Ver todos
                  </Link>
                </div>

                {mockUserData.favorites.length > 0 ? (
                  <div className="space-y-3">
                    {mockUserData.favorites.map((pointId) => {
                      const point = propheticPoints.find(p => p.id === pointId);
                      if (!point) return null;
                      return (
                        <Link
                          key={pointId}
                          href={`/profecias/${point.slug}`}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-amber-50 transition-colors"
                        >
                          <span className="text-2xl">{point.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-slate-800 truncate">
                              {point.title}
                            </p>
                            <p className="text-sm text-slate-500">
                              Punto {point.number}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm text-center py-4">
                    Aún no tienes favoritos
                  </p>
                )}
              </motion.div>

              {/* Recent Notes */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-xl p-5 shadow-sm border border-amber-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-purple-500" />
                    Notas Recientes
                  </h3>
                  <Link
                    href="/mis-notas"
                    className="text-amber-600 hover:text-amber-700 text-sm"
                  >
                    Ver todas
                  </Link>
                </div>

                {mockUserData.recentNotes.length > 0 ? (
                  <div className="space-y-3">
                    {mockUserData.recentNotes.map((note, index) => {
                      const point = propheticPoints.find(p => p.id === note.pointId);
                      if (!point) return null;
                      return (
                        <Link
                          key={index}
                          href={`/profecias/${point.slug}`}
                          className="block p-3 rounded-lg hover:bg-amber-50 transition-colors"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{point.icon}</span>
                            <span className="font-medium text-slate-800 text-sm">
                              {point.title}
                            </span>
                          </div>
                          <p className="text-slate-600 text-sm line-clamp-2">
                            {note.preview}
                          </p>
                          <p className="text-slate-400 text-xs mt-1">
                            {note.date}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm text-center py-4">
                    Aún no tienes notas
                  </p>
                )}
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-5 text-white"
              >
                <h3 className="font-semibold mb-2">
                  ¡Continúa tu lectura!
                </h3>
                <p className="text-amber-100 text-sm mb-4">
                  Te faltan {totalPoints - completedCount} puntos por completar
                </p>
                <Link
                  href={`/profecias/${propheticPoints[completedCount]?.slug || propheticPoints[0].slug}`}
                  className="inline-block bg-white text-amber-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-amber-50 transition-colors"
                >
                  Continuar leyendo →
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
