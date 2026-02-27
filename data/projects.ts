export interface Project {
  title: string;
  category: "Embedded" | "Fullstack";
  description: string;
  tech: string[];
  images: string[]; // <-- On ajoute ça : un tableau de chemins d'images
  github?: string;  
  link?: string;
}

export const myProjects: Project[] = [
  {
    title: "OS Temps Réel - Drone",
    category: "Embedded",
    description: "Conception d'un micro-noyau RTOS pour quadricoptère sur STM32.",
    tech: ["C", "ARM Cortex-M", "FreeRTOS"],
    // Ajoute tes images dans public/images/projects/ et mets les chemins ici
    images: [
      "/images/projects/drone-circuit.jpg.png", // Image principale
      "/images/projects/drone-circuit.jpg.png" // Image secondaire
    ], 
    github: "https://github.com/ton-repo",
  },
  {
    title: "Plateforme IA Edge",
    category: "Fullstack",
    description: "Application Web Next.js pour manager des modèles d'IA sur des Jetson Nano.",
    tech: ["Next.js", "Python", "MQTT", "Jetson Nano"],
    images: [
      "/images/projects/ia-dashboard.jpg"
    ],
  },
  // ... Ajoute tes autres projets ici
];