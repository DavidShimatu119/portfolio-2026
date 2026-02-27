// Définition de l'interface pour garantir la cohérence dans toute l'application
export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tech: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Drone Control System",
    category: "Embedded Systems",
    description: "Système de contrôle de vol temps réel pour drone quadrirotor.",
    longDescription: "Développement d'un firmware personnalisé sur architecture ARM Cortex-M4. Implémentation de boucles PID pour la stabilisation, traitement des données IMU via filtrage de Kalman et communication via protocole MAVLink. Optimisation de la latence pour une réponse ultra-rapide des moteurs.",
    tech: ["C", "C++", "STM32", "FreeRTOS", "Kalman Filter"],
    github: "https://github.com/DavidShimatu119/drone-control", // Remplace par tes liens
    link: "#"
  },
  {
    id: 2,
    title: "Smart Grid Monitor",
    category: "IoT / Industry 4.0",
    description: "Moniteur de consommation d'énergie avec transmission MQTT.",
    longDescription: "Conception d'un nœud capteur intelligent capable de mesurer la consommation électrique en temps réel. Les données sont agrégées localement puis transmises à un dashboard via le protocole MQTT. Gestion de la basse consommation (Low Power) pour une autonomie prolongée sur batterie.",
    tech: ["ESP32", "MQTT", "Python", "InfluxDB", "Grafana"],
    github: "https://github.com/DavidShimatu119/smart-grid",
    link: "#"
  },
  {
    id: 3,
    title: "RTOS Kernel Bridge",
    category: "Systems Architecture",
    description: "Passerelle de communication entre deux noyaux temps-réel.",
    longDescription: "Architecture d'un middleware permettant l'échange sécurisé de messages entre un noyau Linux temps-réel et un système propriétaire. Focus sur la gestion des priorités d'interruption et la synchronisation des ressources partagées pour éviter les inversions de priorité.",
    tech: ["C", "Linux Kernel", "IPC", "Embedded Linux"],
    github: "https://github.com/DavidShimatu119/kernel-bridge",
    link: "#"
  }
];