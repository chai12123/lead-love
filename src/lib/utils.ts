import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

export const PASTEL_COLORS = [
  'bg-[#FFB088]', 'bg-[#7DD8B6]', 'bg-[#FFD93D]', 'bg-[#FF7B7B]', 
  'bg-[#A682FF]', 'bg-[#7DC8F7]', 'bg-[#FF9CEE]', 'bg-[#98FF98]',
  'bg-[#FDFD96]', 'bg-[#CBAACB]'
];

export function getRandomPastelColor() {
  return PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
}
