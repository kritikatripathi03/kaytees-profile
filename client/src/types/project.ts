export interface ProjectItem {
  id: string;
  title: string;
  screenLabel: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  livePlaceholder?: string;
  repoUrl?: string;
  repoPlaceholder?: string;
  isPlaceholder?: boolean;
}
