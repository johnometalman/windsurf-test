export interface PostBase {
  id: number;
  title: string;
  excerpt: string;
  slug: string;
  image: string;
  date: string;
  category: string;
}

export interface Post extends PostBase {
  content: string;
}

export interface PostPreview extends PostBase {}

export interface NavigationItem {
  href: string;
  label: string;
  isActive?: boolean;
}

export interface SocialLink {
  href: string;
  label: string;
  icon?: string;
}
