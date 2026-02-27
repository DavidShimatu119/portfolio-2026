"use client";
import Link from "next/link";
import { siteConfig } from "@/data/config";
import SystemStats from "./SystemStats";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] border-b grid-border bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* CÔTÉ GAUCHE : LOGO + SYSTEM STATS */}
        <div className="flex items-center">
          <Link href="/" className="group flex items-center gap-2">
            <div className="w-2 h-2 bg-accent group-hover:scale-125 transition-transform" />
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] font-bold">
                System_Architect
              </span>
              <span className="font-mono text-[7px] uppercase tracking-[0.2em] opacity-30 -mt-1">
                Embedded_Interface_v2.6
              </span>
            </div>
          </Link>

          {/* L'Easter Egg : Statistiques système en temps réel */}
          <SystemStats />
        </div>

        {/* CÔTÉ DROIT : NAVIGATION */}
        <div className="flex items-center gap-4 md:gap-8 font-mono text-[10px] uppercase tracking-widest">
          {/* Liens visibles uniquement sur PC pour ne pas surcharger */}
          <div className="hidden lg:flex items-center gap-8">
            <a 
              href="#projets" 
              className="hover:text-accent transition-colors opacity-60 hover:opacity-100"
            >
              [ Archive_Travaux ]
            </a>
            <a 
              href="#specs" 
              className="hover:text-accent transition-colors opacity-60 hover:opacity-100"
            >
              [ Tech_Specs ]
            </a>
          </div>

          {/* Bouton de contact principal */}
          <a 
            href={`mailto:${siteConfig.email}`} 
            className="bg-foreground text-background px-4 py-2 hover:bg-accent hover:text-white transition-all duration-300 font-bold border border-transparent hover:border-accent"
          >
            Connect_Init
          </a>
        </div>
      </div>
    </nav>
  );
}