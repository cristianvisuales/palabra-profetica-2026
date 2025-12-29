import Link from "next/link";
import { Facebook, Instagram, Youtube, Mail, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#09090b] border-t border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-medium text-white">Palabra Profética</h3>
                <p className="text-xs text-indigo-400">2026</p>
              </div>
            </div>
            <p className="text-zinc-500 text-sm font-light leading-relaxed">
              Todo lo que la tierra retuvo, hoy el cielo lo libera.
            </p>
            <p className="text-zinc-600 text-sm">
              Profeta Dina Ruta
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium text-white mb-4">Enlaces</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-zinc-500 hover:text-indigo-400 transition-colors text-sm">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/#puntos" className="text-zinc-500 hover:text-indigo-400 transition-colors text-sm">
                  Los 12 Puntos
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="text-zinc-500 hover:text-indigo-400 transition-colors text-sm">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="/registro" className="text-zinc-500 hover:text-indigo-400 transition-colors text-sm">
                  Suscribirse
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium text-white mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-zinc-500 text-sm">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>contacto@palabraprofetica.com</span>
              </li>
              <li className="text-zinc-500 text-sm">
                Ministerio Jesucristo Fuente de Vida
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-medium text-white mb-4">Síguenos</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-500 hover:bg-indigo-500/20 hover:text-indigo-400 transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-500 hover:bg-indigo-500/20 hover:text-indigo-400 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-500 hover:bg-indigo-500/20 hover:text-indigo-400 transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-sm">
              © {new Date().getFullYear()} Palabra Profética 2026
            </p>
            <div className="flex gap-6">
              <Link href="/privacidad" className="text-zinc-600 hover:text-zinc-400 text-sm transition-colors">
                Privacidad
              </Link>
              <Link href="/terminos" className="text-zinc-600 hover:text-zinc-400 text-sm transition-colors">
                Términos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
