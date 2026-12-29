export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  period: string;
  score: string;
  highlight?: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  authors?: string;
  venue: string;
  venueBadge: string;
  details: string;
  role?: string;
  linkPlaceholder: string;
}

export interface AwardItem {
  id: string;
  badge: string;
  title: string;
  organization: string;
  date?: string;
  note?: string;
}

export interface EducationData {
  education: EducationItem[];
  publications: PublicationItem[];
  awards: AwardItem[];
}
