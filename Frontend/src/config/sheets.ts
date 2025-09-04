export type Sheet = {
  id: number;
  title: string;
  description: string;
  link: string;
  colors: {
    border: string;
    bg: string;
    text: string;
    gradient: string;
  };
};

export const SHEETS: Record<number, Sheet> = {
  1: {
    id: 1,
    title: "FCIALL",
    description: "Access the FCIALL platform and explore its comprehensive features",
    link: "/fciall",
    colors: {
      border: "hover:border-blue-300",
      bg: "bg-blue-100 group-hover:bg-blue-200",
      text: "text-blue-600 group-hover:text-blue-700",
      gradient: "from-blue-500 to-blue-600",
    },
  },
  2: {
    id: 2,
    title: "FCI",
    description: "Access the FCI platform and explore its comprehensive features",
    link: "/fci",
    colors: {
      border: "hover:border-yellow-300",
      bg: "bg-yellow-100 group-hover:bg-yellow-200",
      text: "text-yellow-600 group-hover:text-yellow-700",
      gradient: "from-yellow-500 to-yellow-600",
    },
  },
  3: {
    id: 3,
    title: "OKSS",
    description: "Navigate to the OKSS system and manage your operations",
    link: "/okss",
    colors: {
      border: "hover:border-teal-300",
      bg: "bg-teal-100 group-hover:bg-teal-200",
      text: "text-teal-600 group-hover:text-teal-700",
      gradient: "from-teal-500 to-teal-600",
    },
  },
};
