import type { EventConfig } from "mapn";

const config: EventConfig = {
  title: "Rando Spézet 2026",
  description: "Visualisation des tracés de la rando de Spézet 2026",
  types: {
    vtt: {
      label: "VTT",
      icon: "🚴",
      colors: {
        outdoor: ["#009924", "#06a7c7", "#ffe400", "#c45ebd", "#ff0000", "#000000"],
        satellite: ["#31d76b", "#06a7c7", "#ffe400", "#c45ebd", "#ff0000", "#ffffff"],
      },
    },
    marche: {
      label: "Marche",
      icon: "🥾",
      colors: ["#3a2cbd", "#ae45ff", "#ec794b"],
    },
  },
  initialView: { longitude: -3.72794317895395, latitude: 48.17354630561118, zoom: 12 },
};

export default config;
