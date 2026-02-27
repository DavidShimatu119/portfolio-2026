"use client";
import { useState } from "react";
import { siteConfig } from "@/data/config";

export default function ContactTerminal() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("idle"); // idle, sending, success

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setStatus("sending");

    try {
      // Utilisation de ton lien Endpoint Formspree
      const response = await fetch("https://formspree.io/f/xpqjnrbq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          message: input,
          _subject: "Nouveau message depuis ton Portfolio",
          email: "visiteur@portfolio.com" // Label par défaut pour Formspree
        }),
      });

      if (response.ok) {
        setStatus("success");
        setInput("");
      } else {
        throw new Error();
      }
    } catch (error) {
      setStatus("idle");
      alert("Erreur de transmission. Vérifiez votre connexion.");
    }
  };

  return (
    <section id="contact" className="py-24 border-t grid-border">
      <div className="max-w-4xl">
        {/* Header style terminal */}
        <div className="flex items-center gap-3 mb-12">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
          <h2 className="text-xs font-mono uppercase tracking-[0.3em] opacity-40">
            Secure_Connection_Gateway
          </h2>
        </div>

        {/* Terminal avec effets CRT */}
        <div className="bg-foreground/[0.02] border grid-border p-6 md:p-8 font-mono text-sm relative overflow-hidden terminal-screen-curve">
          <div className="terminal-scanlines" />
          <div className="terminal-flicker" />
          <div className="absolute top-0 left-0 w-full h-1 bg-accent/20 z-20" />
          
          <div className="space-y-4 relative z-20">
            <p className="opacity-40 text-[10px]">// Terminal_v1.0.4 - Port: 443</p>
            <p className="text-accent text-lg">Contact_Init: Lancer une discussion ?</p>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex items-start gap-3 md:gap-4">
                <span className="text-accent font-bold mt-1 text-xs md:text-sm whitespace-nowrap">guest@portfolio:~$</span>
                <div className="relative flex-grow">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Tapez votre message ou votre adresse email ici..."
                    className="bg-transparent border-none outline-none w-full resize-none h-32 md:h-40 focus:ring-0 p-0 placeholder:opacity-20 relative z-30 text-xs md:text-sm"
                    disabled={status === "success"}
                  />
                  {/* Curseur clignotant */}
                  {input === "" && status === "idle" && (
                    <span className="terminal-cursor absolute left-0 top-1 ml-0" />
                  )}
                </div>
              </div>

              {/* Barre d'état et bouton */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-4 border-t border-foreground/5 mt-4 gap-4">
                <p className="text-[10px] opacity-30 uppercase tracking-tighter">
                  {status === "idle" && "En attente d'entrée..."}
                  {status === "sending" && "Transmission des données..."}
                  {status === "success" && "Message transmis avec succès."}
                </p>
                
                {status !== "success" ? (
                  <button 
                    type="submit"
                    className="w-full md:w-auto text-[10px] uppercase tracking-[0.2em] border grid-border px-8 py-2.5 hover:bg-accent hover:text-white transition-all disabled:opacity-50 relative z-30 font-bold"
                    disabled={status === "sending"}
                  >
                    [ {status === "sending" ? "Sending..." : "Execute_Send"} ]
                  </button>
                ) : (
                  <button 
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="w-full md:w-auto text-[10px] uppercase text-accent font-bold relative z-30 border border-accent/20 py-2 text-center"
                  >
                    [ Envoyer un autre message ]
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Footer avec tes liens sociaux et Instagram */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 font-mono text-[9px] uppercase tracking-widest">
          
          <div className="flex flex-col gap-2 border-l grid-border pl-4 md:border-none md:pl-0">
            <span className="text-accent opacity-100 font-bold">// Direct_Email</span>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-accent transition-colors opacity-60 hover:opacity-100 lowercase">
              {siteConfig.email}
            </a>
          </div>

          <div className="flex flex-col gap-2 border-l grid-border pl-4 md:border-none md:pl-0">
            <span className="text-accent opacity-100 font-bold">// Social_Nodes</span>
            <div className="flex flex-wrap gap-4 opacity-60">
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all">LinkedIn</a>
              <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all">GitHub</a>
              <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all">Instagram</a>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-l grid-border pl-4 md:border-none md:pl-0">
            <span className="text-accent opacity-100 font-bold">// System_Status</span>
            <div className="flex items-center gap-2 opacity-60">
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${status === "success" ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" : "bg-accent"}`}></span>
              <span>{status === "success" ? "Data_Sent_Success" : "Encrypted_Link_Active"}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}