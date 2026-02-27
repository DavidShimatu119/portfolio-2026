"use client";
import { motion, AnimatePresence } from "framer-motion";
// On importe l'interface unique pour éviter les conflits de types
import { Project } from "@/data/projects";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  // Le drawer ne s'affiche que si un projet est sélectionné
  if (!project) return null;

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Overlay sombre */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[140]"
          />

          {/* Le Tiroir (Drawer) */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full md:w-[550px] bg-background border-l grid-border z-[150] shadow-2xl overflow-y-auto"
          >
            {/* Effet Scanline thématique */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] terminal-scanlines" />

            {/* Bouton Close optimisé */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-50 font-mono text-[10px] uppercase tracking-[0.2em] border grid-border px-4 py-2 hover:bg-accent hover:text-white transition-all bg-background"
            >
              [ Close_X ]
            </button>

            <div className="p-8 md:p-12 mt-16 md:mt-20 space-y-10 font-mono">
              {/* En-tête */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-accent text-[10px] uppercase tracking-widest">
                  <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                  {project.category}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter uppercase italic">
                  {project.title}
                </h2>
              </div>

              {/* Technologies utilisées */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item, index) => (
                  <span 
                    key={index}
                    className="text-[9px] border grid-border px-2 py-1 opacity-60"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Description détaillée (longDescription) */}
              <div className="space-y-6">
                <div className="text-[10px] uppercase text-accent font-bold">// Project_Brief</div>
                <p className="text-sm md:text-base leading-relaxed opacity-80 font-sans">
                  {project.longDescription}
                </p>
              </div>

              {/* Actions / Liens */}
              <div className="pt-10 border-t grid-border flex flex-col gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group border grid-border p-4 hover:bg-foreground hover:text-background transition-all"
                  >
                    <span className="text-xs uppercase tracking-widest">Source_Code (GitHub)</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                )}
                {project.link && project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group bg-accent p-4 text-white transition-all"
                  >
                    <span className="text-xs uppercase tracking-widest font-bold text-background">Live_Deployment</span>
                    <span className="group-hover:translate-x-1 transition-transform text-background font-bold">→</span>
                  </a>
                )}
              </div>

              {/* Footer Déco */}
              <div className="pt-20 opacity-20 text-[8px] uppercase tracking-[0.5em] text-center">
                Secure_Data_Access_Granted // {new Date().getFullYear()}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}