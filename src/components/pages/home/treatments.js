import general from "../../../assets/images/treatments/general.jpg";
import cosmetic from "../../../assets/images/treatments/cosmetic.jpg";
import orthodontics from "../../../assets/images/treatments/orthodontics.jpg";

export const treatments = [
  {
    id: 1,
    title: "General Dentistry",
    description:
      "Foundation for a lifetime of healthy smiles and preventive care.",
    image: general,
    tags: ["Hygiene", "Fillings"],
    color: "from-teal-900/90 via-teal-800/30 to-transparent",
  },

  {
    id: 2,
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with veneers, whitening, and artistic precision.",
    image: cosmetic,
    tags: ["Veneers", "Whitening"],
    color: "from-rose-600/90 via-rose-500/20 to-transparent",
  },

  {
    id: 3,
    title: "Orthodontics",
    description:
      "Modern alignment solutions for children and adults of all ages.",
    image: orthodontics,
    tags: ["Braces", "Invisalign"],
    color: "from-teal-900/90 via-teal-800/30 to-transparent",
  },
];