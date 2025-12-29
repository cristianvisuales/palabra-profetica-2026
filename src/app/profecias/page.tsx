"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { PropheticCard } from "@/components/prophetic-card";
import { ProgressBar } from "@/components/progress-bar";
import { propheticPoints } from "@/data/prophetic-points";

// Mock data
const mockUserData = {
  name: "Usuario",
  completedPoints: [1, 2, 3],
  favorites: [3, 7],
};

export default function ProfeciasPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50">
      <Header isAuthenticated userName={mockUserData.name} />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Los 12 Puntos Proféticos
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              Alumbramiento Profético 2026 - Todo lo que la tierra retuvo, hoy el cielo lo libera
            </p>
            
            {/* Progress */}
            <div className="max-w-md mx-auto">
              <ProgressBar 
                current={mockUserData.completedPoints.length} 
                total={propheticPoints.length} 
              />
            </div>
          </motion.div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {propheticPoints.map((point, index) => (
              <PropheticCard
                key={point.id}
                point={point}
                isCompleted={mockUserData.completedPoints.includes(point.id)}
                isFavorite={mockUserData.favorites.includes(point.id)}
                index={index}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
