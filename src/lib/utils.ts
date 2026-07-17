import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export function getTimeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: "text-emerald-400",
    warning: "text-amber-400",
    critical: "text-red-400",
    inactive: "text-gray-400",
    resolved: "text-blue-400",
    pending: "text-yellow-400",
    completed: "text-green-400",
    "in-progress": "text-cyan-400",
  };
  return colors[status.toLowerCase()] || "text-gray-400";
}

export function getStatusBgColor(status: string): string {
  const colors: Record<string, string> = {
    active: "bg-emerald-400/10 border-emerald-400/20",
    warning: "bg-amber-400/10 border-amber-400/20",
    critical: "bg-red-400/10 border-red-400/20",
    inactive: "bg-gray-400/10 border-gray-400/20",
    resolved: "bg-blue-400/10 border-blue-400/20",
    pending: "bg-yellow-400/10 border-yellow-400/20",
    completed: "bg-green-400/10 border-green-400/20",
    "in-progress": "bg-cyan-400/10 border-cyan-400/20",
  };
  return colors[status.toLowerCase()] || "bg-gray-400/10 border-gray-400/20";
}
