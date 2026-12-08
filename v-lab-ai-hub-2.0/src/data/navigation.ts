import type { NavItem } from "../types";

export const navigation: NavItem[] = [
  { id: "overview", label: "Tổng quan", group: "WORKSPACE", icon: "⌂" },
  { id: "physics", label: "Phòng thí nghiệm Vật lí", group: "LABORATORY", icon: "◉" },
  { id: "chemistry", label: "Phòng thí nghiệm Hóa học", group: "LABORATORY", icon: "⚗" },
  { id: "curriculum", label: "Thư viện kiến thức", group: "LEARNING", icon: "▤" },
  { id: "research", label: "Research Studio", group: "RESEARCH", icon: "⌁" },
  { id: "vision", label: "AI Vision Lab", group: "RESEARCH", icon: "▣" },
  { id: "assistant", label: "AI Science Assistant", group: "INTELLIGENCE", icon: "✳" },
  { id: "academy", label: "Science Academy", group: "LEARNING", icon: "♜" }
];
