"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // On attend que le composant soit monté pour éviter les erreurs d'hydratation
  useEffect(() => setMounted(true), []);

  return (
    <nav className="fixed top-0 w-full z-[200] border-b grid-border bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
        
        {/* LOGO / NOM */}
        <Link href="/" className="font-bold hover:text-accent transition-colors">
          David_Shimatu // OS_V1
        </Link>

        {/* NAVIGATION & THEME TOGGLE */}
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-8">
            <a href="#projets" className="hover:text-accent transition-colors">Archive_Travaux</a>
            <a href="#specs" className="hover:text-accent transition-colors">Specs_Techniques</a>
          </div>

          {/* BOUTON LIGHT/DARK MODE */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="group relative p-2 border grid-border hover:bg-accent transition-all duration-300"
            aria-label="Toggle Theme"
          >
            {mounted && (
              <span className="relative z-10 group-hover:text-background font-bold">
                {theme === "dark" ? "[ LIGHT_MODE ]" : "[ DARK_MODE ]"}
              </span>
            )}
            {/* Effet au survol */}
            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
          </button>
        </div>
      </div>
    </nav>
  );
}