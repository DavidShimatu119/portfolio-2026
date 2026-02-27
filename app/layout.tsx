import "./globals.css";
import Navbar from "@/components/Navbar";
import LoadingScreen from "@/components/LoadingScreen";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Playfair_Display, JetBrains_Mono, Inter } from "next/font/google";

// Police Serif pour les titres (Artsy/Premium)
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ['normal', 'italic'],
});

// Police Mono pour les détails tech (Engineer/Clean)
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

// Police Sans pour le texte de lecture (Moderne/Elegant)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Artiste du Code | Fullstack & Embedded",
  description: "L'élégance du web alliée à la précision des systèmes embarqués.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body 
        className={`${playfair.variable} ${jetbrains.variable} ${inter.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          {/* Écran de chargement "System_Init" */}
          <LoadingScreen />

          {/* Grain organique subtil (0.02 pour plus de sobriété) */}
          <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          
          <Navbar />
          
          <main className="relative min-h-screen">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}