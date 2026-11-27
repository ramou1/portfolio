import type { Copy } from "@/i18n/copy";

export interface Project {
  id: string;
  title: Copy;
  images: string[];
  altText: Copy;
  slideImage?: string;
  category: string;
  tools: string[];
  description: Copy;
  externalLink?: string | null;
  repoLink?: string | null;
  ariaLabel: Copy;
  showSlide: boolean;
}