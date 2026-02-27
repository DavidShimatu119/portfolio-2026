"use client";

import { useState } from "react";
import { myProjects, Project } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import Image from "next/image";
import ProjectDrawer from "@/components/ProjectDrawer";
import ContactTerminal from "@/components/ContactTerminal";

export default function Home() {
  // État pour gérer le projet sélectionné et l'ouverture du volet latéral
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <main className="max-w-6xl mx-auto px-6 mb-24">
      {/* --- HERO SECTION : IDENTITY & TECH --- */}
      <section className="pt-32 pb-20 border-b grid-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* COLONNE GAUCHE : TEXTE & DATA */}
          <div className="lg:col-span-8 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-60">
                  System_Init // User_Authorized
                </span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-bold leading-[0.85] mb-8 uppercase tracking-tighter">
                Fullstack <br />
                <span className="text-accent">Embedded</span>
              </h1>
              
              <p className="text-lg md:text-2xl opacity-70 max-w-xl font-light leading-snug mb-12">
                Conception de systèmes où le logiciel et le matériel ne font qu'un. 
                Focus sur la performance brute et l'élégance fonctionnelle.
              </p>
            </div>

            {/* Détails techniques bas de hero */}
            <div className="hidden lg:block">
              <div className="font-mono text-[10px] flex gap-12 opacity-40 uppercase tracking-tighter">
                <div>
                   <p className="text-accent mb-1">// Location</p>
                   <p>48.8566° N, 2.3522° E</p>
                </div>
                <div>
                   <p className="text-accent mb-1">// Role</p>
                   <p>Software Architect</p>
                </div>
                <div>
                   <p className="text-accent mb-1">// Status</p>
                   <p>Available_2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* COLONNE DROITE : PHOTO MASSIVE */}
          <div className="lg:col-span-4 relative group w-full">
            <div className="absolute -top-4 -right-4 w-12 h-12 border-t border-r border-accent opacity-40 group-hover:opacity-100 transition-opacity" />
            <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b border-l border-accent opacity-40 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative aspect-[3/4] w-full overflow-hidden border grid-border grayscale hover:grayscale-0 transition-all duration-700 bg-foreground/5 shadow-2xl">
              <Image 
                src="/images/me.jpg" 
                alt="Propriétaire du Portfolio"
                fill
                priority
                className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 ease-out"
              />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-background/90 backdrop-blur-sm border-t grid-border translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="font-mono text-[10px] text-accent uppercase tracking-widest text-center">
                  Identity_Verified // Lead_Dev
                </p>
              </div>
            </div>
            
            <div className="absolute -right-8 top-1/2 -rotate-90 origin-center hidden xl:block">
              <span className="font-mono text-[9px] uppercase tracking-[0.5em] opacity-30 whitespace-nowrap">
                Lead_Engineer_Series_26
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION PROJETS (Cible de Archive_Travaux) --- */}
      <section id="projets" className="py-20">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-xs font-mono uppercase tracking-[0.3em] opacity-40">
            Work_Archive
          </h2>
          <div className="font-mono text-[10px] opacity-40">
            [{myProjects.length}] Projets sélectionnés
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l grid-border">
          {myProjects.map((project, index) => (
            <div 
              key={index} 
              onClick={() => setSelectedProject(project)}
              className="group border-r border-b grid-border hover:bg-accent/[0.03] transition-all duration-500 flex flex-col min-h-[500px] cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b grid-border bg-foreground/5">
                {project.images && project.images.length > 0 ? (
                  <Image 
                    src={project.images[0]} 
                    alt={project.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-serif italic opacity-10">{project.title[0]}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-10">
                  <span className="font-mono text-[10px] opacity-30 group-hover:text-accent transition-colors">
                    SCN_{index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>
                  <span className="text-[10px] font-mono border grid-border px-2 py-0.5 rounded-full uppercase opacity-60">
                    {project.category}
                  </span>
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-4 tracking-tighter uppercase group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm opacity-60 font-light leading-relaxed mb-8 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-6 mt-auto">
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-[9px] font-mono uppercase tracking-tighter opacity-50 group-hover:opacity-100 group-hover:text-accent transition-all">
                        [{t}]
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECTION TECH SPECS (COMPÉTENCES) --- */}
      <section id="specs" className="py-20 border-t grid-border">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-xs font-mono uppercase tracking-[0.3em] opacity-40">
            Technical_Specifications
          </h2>
          <div className="font-mono text-[10px] opacity-40 uppercase">
            Stack_Efficiency_Report
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-foreground/10 border border-foreground/10">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="bg-background p-8 flex flex-col">
              <h3 className="font-mono text-[10px] text-accent mb-10 uppercase tracking-widest">
                // {cat.title}
              </h3>
              
              <div className="space-y-8">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="group">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-sm font-bold uppercase tracking-tighter">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[9px] opacity-40">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-[2px] w-full bg-foreground/5 relative overflow-hidden">
                      <div 
                        className="absolute h-full bg-foreground/20 group-hover:bg-accent transition-all duration-700 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-16 pt-4 border-t border-foreground/5">
                <span className="font-mono text-[8px] opacity-20 uppercase">
                  Optimization_Passed
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECTION CONTACT TERMINAL --- */}
      <ContactTerminal />

      {/* --- FOOTER --- */}
      <footer className="py-12 border-t grid-border flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest">
          Conçu pour la performance — 2026
        </p>
        <div className="flex gap-8">
          {["GitHub", "LinkedIn", "Mail"].map((link) => (
            <a 
              key={link} 
              href="#" 
              className="font-mono text-[10px] uppercase tracking-widest hover:text-accent transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </footer>

      {/* --- PROJECT DRAWER (MODAL) --- */}
      <ProjectDrawer 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </main>
  );
}