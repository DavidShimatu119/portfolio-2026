"use client";
import { useState, useEffect } from "react";

export default function SystemStats() {
  const [stats, setStats] = useState({
    cpu: 12,
    ram: 45,
    temp: 38,
    uptime: "00:00:00:00"
  });

  useEffect(() => {
    // Calcul de l'uptime fictif basé sur l'heure de chargement
    const startTime = Date.now();

    const interval = setInterval(() => {
      // Simulation des variations système
      const newCpu = Math.floor(Math.random() * (22 - 4 + 1)) + 4;
      const newRam = Math.floor(Math.random() * (48 - 42 + 1)) + 42;
      const newTemp = Math.floor(Math.random() * (44 - 35 + 1)) + 35;

      // Calcul de l'uptime (HH:MM:SS)
      const now = Date.now();
      const diff = now - startTime;
      const hours = Math.floor(diff / 3600000).toString().padStart(2, '0');
      const mins = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
      const secs = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
      const ms = Math.floor((diff % 1000) / 10).toString().padStart(2, '0');

      setStats({
        cpu: newCpu,
        ram: newRam,
        temp: newTemp,
        uptime: `00:${hours}:${mins}:${secs}`
      });
    }, 2000); // Mise à jour toutes les 2 secondes

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:flex gap-6 font-mono text-[9px] uppercase tracking-tighter opacity-40 border-l grid-border pl-6 ml-6 transition-opacity hover:opacity-100">
      {/* CPU */}
      <div className="flex flex-col min-w-[50px]">
        <span className="text-accent font-bold opacity-100">// CPU_Load</span>
        <div className="flex items-center gap-1">
          <div className="w-12 h-1 bg-foreground/10 relative overflow-hidden">
            <div 
              className="absolute h-full bg-accent transition-all duration-1000" 
              style={{ width: `${stats.cpu}%` }} 
            />
          </div>
          <span>{stats.cpu}%</span>
        </div>
      </div>

      {/* RAM */}
      <div className="flex flex-col">
        <span className="text-accent font-bold opacity-100">// Mem_Alloc</span>
        <span>{stats.ram}.4 GB</span>
      </div>

      {/* TEMP */}
      <div className="flex flex-col">
        <span className="text-accent font-bold opacity-100">// Core_Temp</span>
        <span className={`${stats.temp > 40 ? "text-red-500 animate-pulse font-bold" : ""} transition-colors`}>
          +{stats.temp}.2°C
        </span>
      </div>

      {/* UPTIME */}
      <div className="flex flex-col">
        <span className="text-accent font-bold opacity-100">// Sys_Uptime</span>
        <span className="tabular-nums">{stats.uptime}</span>
      </div>

      {/* STATUS INDICATOR */}
      <div className="flex items-center gap-2 border-l grid-border pl-4">
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
        <span className="text-[8px]">Kernel_Stable</span>
      </div>
    </div>
  );
}