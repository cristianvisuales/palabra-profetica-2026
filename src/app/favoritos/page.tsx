"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { PropheticCard } from "@/components/prophetic-card";
import { propheticPoints } from "@/data/prophetic-points";

// Mock data
const mockFavorites = [3, 7, 12];

export default function FavoritosPage() {
  const favoritePoints = propheticPoints.filter(p => mockFavorites.includes(p.id));

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50">
      <Header isAuthenticated userName="Usuario" />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
              <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Mis Favoritos
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Los puntos proféticos que has marcado como favoritos
            </p>
          </motion.div>

          {/* Content */}
          {favoritePoints.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoritePoints.map((point, index) => (
                <PropheticCard
                  key={point.id}
                  point={point}
                  isFavorite={true}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-12 h-12 text-slate-300" />
              </div>
              <h2 className="text-xl font-semibold text-slate-800 mb-2">
                No tienes favoritos aún
              </h2>
              <p className="text-slate-600 mb-6">
                Marca los puntos proféticos que más te impacten para acceder rápidamente
              </p>
              <a
                href="/profecias"
                className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium"
              >
                Explorar los 12 puntos →
              </a>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
