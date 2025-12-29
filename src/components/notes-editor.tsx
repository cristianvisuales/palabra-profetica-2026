"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Save, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface NotesEditorProps {
  initialContent?: string;
  onSave: (content: string) => Promise<void>;
  placeholder?: string;
  autoSaveDelay?: number;
}

export function NotesEditor({
  initialContent = "",
  onSave,
  placeholder = "Escribe tus notas aquí...",
  autoSaveDelay = 2000,
}: NotesEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Auto-save functionality
  useEffect(() => {
    if (!hasChanges) return;

    const timer = setTimeout(async () => {
      await handleSave();
    }, autoSaveDelay);

    return () => clearTimeout(timer);
  }, [content, hasChanges, autoSaveDelay]);

  const handleSave = useCallback(async () => {
    if (!hasChanges || isSaving) return;

    setIsSaving(true);
    try {
      await onSave(content);
      setIsSaved(true);
      setHasChanges(false);
      setTimeout(() => setIsSaved(false), 2000);
    } catch (error) {
      console.error("Error saving note:", error);
    } finally {
      setIsSaving(false);
    }
  }, [content, hasChanges, isSaving, onSave]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setHasChanges(true);
    setIsSaved(false);
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <Textarea
          value={content}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full min-h-[200px] p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 focus:bg-zinc-900 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all resize-none text-zinc-300 placeholder:text-zinc-600 font-light"
        />
        
        {/* Status indicator */}
        <div className="absolute bottom-3 right-3">
          {isSaving && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-1 text-zinc-500 text-sm"
            >
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Guardando...</span>
            </motion.div>
          )}
          {isSaved && !isSaving && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-1 text-emerald-400 text-sm"
            >
              <Check className="w-4 h-4" />
              <span>Guardado</span>
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-zinc-600">
          {hasChanges ? "Cambios sin guardar" : "Autoguardado activado"}
        </p>
        <Button
          size="sm"
          onClick={handleSave}
          disabled={!hasChanges || isSaving}
          className="bg-indigo-500 hover:bg-indigo-600 rounded-full"
        >
          <Save className="w-4 h-4 mr-2" />
          Guardar
        </Button>
      </div>
    </div>
  );
}
