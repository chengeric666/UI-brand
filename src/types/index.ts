export interface Source {
  id: string;
  name: string;
  favicon: string;
  url: string;
  title?: string;
  thumbnail?: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content?: ArticleContent[];
  image: string;
  publishedAt: string;
  relativeTime: string;
  sources: Source[];
  sourceCount: number;
  category: Category;
  isFeatured?: boolean;
  liked?: boolean;
}

export interface ArticleContent {
  type: 'paragraph' | 'heading';
  text: string;
  citations?: Citation[];
}

export interface Citation {
  id: string;
  label: string;
  sources: Source[];
}

export type Category = 'for-you' | 'top' | 'tech' | 'finance' | 'arts' | 'sports' | 'entertainment';

export interface CategoryInfo {
  id: Category;
  label: string;
  icon?: string;
}

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  icon: string;
  forecast: DayForecast[];
}

export interface DayForecast {
  day: string;
  high: number;
  low: number;
  icon: string;
}

export interface MarketData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  chartData: number[];
}

export interface TrendingStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  isPro: boolean;
}
