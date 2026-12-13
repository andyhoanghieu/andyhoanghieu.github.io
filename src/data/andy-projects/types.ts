export type ProjectArticleBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string; italic?: boolean }
  | { type: 'ul'; items: string[]; trailingSpace?: boolean }
  | { type: 'ol'; items: string[] }
  | { type: 'img'; src: string; width: number; height: number; alt?: string };

export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  featured?: boolean;
  startDate?: string;
  client?: string;
  role?: string;
  overview?: string;
  articleBlocks?: ProjectArticleBlock[];
}
