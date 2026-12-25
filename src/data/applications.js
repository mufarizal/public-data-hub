import {
  Activity,
  Banknote,
  BookOpen,
  ChefHat,
  CloudSun,
  GitBranch,
  Globe,
  Telescope,
} from "lucide-react";

export const applications = [
  {
    id: "weather",
    name: "Weather Intelligence",
    description:
      "Forecasts, hourly conditions, and climate insights for any location on Earth",
    category: "Earth & Climate",
    provider: "Open-Meteo",
    icon: CloudSun,
    accent: "#38bdf8",
    status: "planned",
    path: null,
  },
  {
    id: "indonesia-earthquake",
    name: "Indonesia Earthquake Tracker",
    description:
      "Track the latest earthquakes across Indonesia with magnitude, depth, and felt-area data",
    category: "Earth & Climate",
    provider: "BMKG",
    icon: Activity,
    accent: "#fb7185",
    status: "planned",
    path: null,
  },
  {
    id: "global-seismic",
    name: "Global Seismic Monitor",
    description:
      "Explore worldwide seismic and filter earthquakes by magnitude, region, and time",
    category: "Earth & Climate",
    provider: "USGS",
    icon: Globe,
    accent: "#f97316",
    status: "planned",
    path: null,
  },
  {
    id: "currency",
    name: "Currency Intelligence",
    description:
      "Convert currencies and explore historical exchange rate trends.",
    category: "Finance",
    provider: "Frankfurter",
    icon: Banknote,
    accent: "#2dd4bf",
    status: "planned",
    path: null,
  },
  {
    id: "space",
    name: "Space Explorer",
    description:
      "Browse astronomy pictures, Mars rover imagery, and near-Earth object data",
    category: "Science & Knowledge",
    provider: "NASA Open APIs",
    icon: Telescope,
    accent: "#818cf8",
    status: "planned",
    path: null,
  },
  {
    id: "developer",
    name: "Developer Explorer",
    description:
      "Analyze Github profiles, repositories, languages, and contributions activity",
    category: "Developer",
    provider: "Github REST API",
    icon: GitBranch,
    accent: "#a78bfa",
    status: "planned",
    path: null,
  },
  {
    id: "library",
    name: "Digital Library",
    description:
      "Discover books, authors, and subjects from a global open library catalog",
    category: "Science & Knowledge",
    provider: "Open Library",
    icon: BookOpen,
    accent: "#e879f9",
    status: "planned",
    path: null,
  },
  {
    id: "recipe",
    name: "Recipe Explorer",
    description:
      "Search recipes by name, ingredient, or cuisine and browse step-by-step instructions",
    category: "Lifestyle",
    provider: "TheMealDB",
    icon: ChefHat,
    accent: "#facc15",
    status: "planned",
    path: null,
  },
];

export const ALL_CATEGORIES = "ALL";
export const applicationCategories = [
  ALL_CATEGORIES,
  ...new Set(applications.map((app) => app.category)),
];
