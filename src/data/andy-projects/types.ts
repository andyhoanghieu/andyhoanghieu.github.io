export type ProjectArticleBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string; italic?: boolean }
  | { type: 'ul'; items: string[]; trailingSpace?: boolean }
  | { type: 'ol'; items: string[] }
  | { type: 'img'; src: string; width: number; height: number; alt?: string }
  | {
      type: 'numbered-cards';
      title?: string;
      columns?: 2 | 4;
      cards: {
        number: number;
        title: string;
        paragraphs: { leadBold?: string; text: string }[];
      }[];
    }
  | {
      type: 'bento-results';
      title?: string;
      cards: {
        theme: 'dark' | 'light';
        title: string;
        description?: string;
        variant: 'architecture' | 'screens' | 'design-system' | 'metrics';
        metrics?: { label: string; value: string; delta: string; trend: 'up' | 'down' }[];
      }[];
    }
  | {
      type: 'process-timeline';
      title?: string;
      phases: {
        title: string;
        period: string;
        steps: { title: string; description: string; tags?: string[]; offset?: boolean }[];
        footerTag?: string;
      }[];
    }
  | {
      type: 'interview-cards';
      title?: string;
      intro: string;
      groups: {
        number: number;
        title: string;
        description: string;
        questions: string[];
      }[];
    }
  | {
      type: 'personas-grid';
      title?: string;
      personas: {
        name: string;
        role: string;
        initials: string;
        tasks: string;
        goals: string;
        needs: string;
      }[];
    }
  | {
      type: 'user-flows';
      title?: string;
      flows: {
        number: number;
        role: string;
        lanes: { label?: string; steps: string[] }[];
      }[];
    }
  | {
      type: 'outcomes-grid';
      title: string;
      subtitle?: string;
      items: { title: string; description: string }[];
    };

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
