export interface EventDef {
  slug: string;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  venue: string;
  description: string;
  image: string;
  video?: string;
  poster?: string;
  palette: {
    primary: string;
    accent: string;
    dark: string;
    gradient: string;
  };
  motion: "fluid" | "geometric" | "organic";
  speakers: string[];
}
