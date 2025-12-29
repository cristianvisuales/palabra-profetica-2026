"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function FavoriteButton({
  isFavorite,
  onToggle,
  size = "md",
  showLabel = false,
  className,
}: FavoriteButtonProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <button
      onClick={onToggle}
      className={cn(
        "relative flex items-center gap-2 transition-all",
        className
      )}
    >
      <motion.div
        className={cn(
          "relative flex items-center justify-center rounded-full transition-colors",
          sizeClasses[size],
          isFavorite
            ? "bg-rose-500/20 text-rose-400"
            : "bg-zinc-800 text-zinc-500 hover:bg-rose-500/10 hover:text-rose-400"
        )}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          animate={isFavorite ? { scale: [1, 1.3, 1] } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Heart
            className={cn(
              iconSizes[size],
              isFavorite && "fill-current"
            )}
          />
        </motion.div>

        {/* Burst effect */}
        <AnimatePresence>
          {isFavorite && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-rose-400 rounded-full"
                  initial={{ scale: 0, x: 0, y: 0 }}
                  animate={{
                    scale: [0, 1, 0],
                    x: Math.cos((i * 60 * Math.PI) / 180) * 20,
                    y: Math.sin((i * 60 * Math.PI) / 180) * 20,
                  }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.02 }}
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </motion.div>

      {showLabel && (
        <span
          className={cn(
            "text-sm transition-colors",
            isFavorite ? "text-rose-400" : "text-zinc-500"
          )}
        >
          {isFavorite ? "Favorito" : "Agregar"}
        </span>
      )}
    </button>
  );
}
