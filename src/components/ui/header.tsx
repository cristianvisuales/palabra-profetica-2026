"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, LogOut, BookOpen, Heart, FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  isAuthenticated?: boolean;
  userName?: string;
}

export function Header({ isAuthenticated = false, userName }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#09090b]/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-medium text-white leading-tight">
                Palabra Profética
              </h1>
              <p className="text-xs text-indigo-400 -mt-0.5">2026</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="px-4 py-2 text-zinc-400 hover:text-white transition-colors text-sm"
                >
                  Dashboard
                </Link>
                <Link
                  href="/profecias"
                  className="px-4 py-2 text-zinc-400 hover:text-white transition-colors text-sm"
                >
                  Profecías
                </Link>
                <Link
                  href="/favoritos"
                  className="px-4 py-2 text-zinc-400 hover:text-white transition-colors text-sm"
                >
                  Favoritos
                </Link>
                <Link
                  href="/mis-notas"
                  className="px-4 py-2 text-zinc-400 hover:text-white transition-colors text-sm"
                >
                  Mis Notas
                </Link>
                <div className="flex items-center gap-3 ml-4 pl-4 border-l border-zinc-800">
                  <span className="text-sm text-zinc-500">
                    {userName || "Usuario"}
                  </span>
                  <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800" asChild>
                    <Link href="/cuenta">
                      <User className="w-4 h-4 mr-2" />
                      Cuenta
                    </Link>
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/#puntos"
                  className="px-4 py-2 text-zinc-400 hover:text-white transition-colors text-sm"
                >
                  Los 12 Puntos
                </Link>
                <Link
                  href="/#testimonios"
                  className="px-4 py-2 text-zinc-400 hover:text-white transition-colors text-sm"
                >
                  Testimonios
                </Link>
                <Link
                  href="/#pricing"
                  className="px-4 py-2 text-zinc-400 hover:text-white transition-colors text-sm"
                >
                  Precios
                </Link>
                <div className="flex items-center gap-2 ml-4">
                  <Button variant="ghost" className="text-zinc-400 hover:text-white hover:bg-zinc-800" asChild>
                    <Link href="/login">Iniciar Sesión</Link>
                  </Button>
                  <Button
                    asChild
                    className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white rounded-full"
                  >
                    <Link href="/registro">Suscribirse</Link>
                  </Button>
                </div>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5"
          >
            <nav className="px-4 py-4 space-y-1">
              {isAuthenticated ? (
                <>
                  <MobileNavLink href="/dashboard" icon={<BookOpen className="w-5 h-5" />}>
                    Dashboard
                  </MobileNavLink>
                  <MobileNavLink href="/profecias" icon={<FileText className="w-5 h-5" />}>
                    Profecías
                  </MobileNavLink>
                  <MobileNavLink href="/favoritos" icon={<Heart className="w-5 h-5" />}>
                    Favoritos
                  </MobileNavLink>
                  <MobileNavLink href="/mis-notas" icon={<FileText className="w-5 h-5" />}>
                    Mis Notas
                  </MobileNavLink>
                  <div className="pt-2 mt-2 border-t border-zinc-800">
                    <MobileNavLink href="/cuenta" icon={<User className="w-5 h-5" />}>
                      Mi Cuenta
                    </MobileNavLink>
                    <MobileNavLink href="/logout" icon={<LogOut className="w-5 h-5" />}>
                      Cerrar Sesión
                    </MobileNavLink>
                  </div>
                </>
              ) : (
                <>
                  <MobileNavLink href="/#puntos" icon={<BookOpen className="w-5 h-5" />}>
                    Los 12 Puntos
                  </MobileNavLink>
                  <MobileNavLink href="/#testimonios" icon={<Heart className="w-5 h-5" />}>
                    Testimonios
                  </MobileNavLink>
                  <MobileNavLink href="/#pricing" icon={<FileText className="w-5 h-5" />}>
                    Precios
                  </MobileNavLink>
                  <div className="pt-4 space-y-2">
                    <Button variant="outline" className="w-full border-zinc-700 text-zinc-300" asChild>
                      <Link href="/login">Iniciar Sesión</Link>
                    </Button>
                    <Button
                      className="w-full bg-gradient-to-r from-indigo-500 to-violet-500"
                      asChild
                    >
                      <Link href="/registro">Suscribirse</Link>
                    </Button>
                  </div>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileNavLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-400 hover:bg-zinc-800/50 hover:text-white transition-colors"
    >
      {icon}
      <span className="text-sm">{children}</span>
    </Link>
  );
}
