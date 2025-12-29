"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Check, Lock } from "lucide-react";
import { PropheticPoint } from "@/types";
import { cn } from "@/lib/utils";

interface PropheticCardProps {
  point: PropheticPoint;
  isCompleted?: boolean;
  isFavorite?: boolean;
  isLocked?: boolean;
  onFavoriteToggle?: () => void;
  index?: number;
}

export function PropheticCard({
  point,
  isCompleted = false,
  isFavorite = false,
  isLocked = false,
  onFavoriteToggle,
  index = 0,
}: PropheticCardProps) {
  const cardContent = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={!isLocked ? { y: -5, scale: 1.02 } : undefined}
      className={cn(
        "relative group rounded-2xl overflow-hidden bg-white shadow-lg border border-amber-100",
        "transition-shadow duration-300",
        !isLocked && "hover:shadow-xl hover:border-amber-200 cursor-pointer",
        isLocked && "opacity-80"
      )}
    >
      {/* Header with gradient */}
      <div className="relative h-32 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-amber-400 rounded-full translate-x-1/2 translate-y-1/2" />
        </div>

        {/* Point number */}
        <div className="absolute top-4 left-4">
          <span className="text-amber-400 text-sm font-medium">
            Punto {point.number}
          </span>
        </div>

        {/* Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl">{point.icon}</span>
        </div>

        {/* Status badges */}
        <div className="absolute top-4 right-4 flex gap-2">
          {isCompleted && (
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
              <Check className="w-4 h-4 text-white" />
            </div>
          )}
          {isFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onFavoriteToggle?.();
              }}
              className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <Heart className="w-4 h-4 text-white fill-white" />
            </button>
          )}
          {isLocked && (
            <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center">
              <Lock className="w-4 h-4 text-white" />
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-lg text-slate-800 mb-1 line-clamp-1 group-hover:text-amber-600 transition-colors">
          {point.title}
        </h3>
        <p className="text-amber-600 text-sm font-medium mb-3">
          {point.subtitle}
        </p>
        <p className="text-slate-600 text-sm line-clamp-2">
          {point.description}
        </p>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {point.bible_verses.length} versículos
          </span>
          {!isLocked && (
            <span className="text-amber-600 text-sm font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              Leer más →
            </span>
          )}
        </div>
      </div>

      {/* Locked overlay */}
      {isLocked && (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
          <div className="text-center p-4">
            <Lock className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-slate-600 font-medium">Contenido Premium</p>
            <p className="text-slate-500 text-sm">Suscríbete para acceder</p>
          </div>
        </div>
      )}
    </motion.div>
  );

  if (isLocked) {
    return cardContent;
  }

  return (
    <Link href={`/profecias/${point.slug}`}>
      {cardContent}
    </Link>
  );
}
