import { FaPlane, FaHotel, FaTrain, FaBuilding } from "react-icons/fa";

export type Category = "flight" | "hotel" | "rail" | "other";

export const categories = [
  {
    id: "flight",
    label: "Flight",
    icon: FaPlane,
  },
  {
    id: "hotel",
    label: "Hotel",
    icon: FaHotel,
  },
  {
    id: "rail",
    label: "Rail",
    icon: FaTrain,
  },
  {
    id: "other",
    label: "Other",
    icon: FaBuilding,
  },
] as const;
