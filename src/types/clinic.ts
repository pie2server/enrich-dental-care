export type Dentist = {
  name: string;
  role: string;
  qualifications: string[];
  registration?: string;
  bio: string;
  photo: string;
};

export type Testimonial = { quote: string; name: string; source: "Google" | "Patient"; url?: string };

export type GalleryPhoto = { src: string; alt: string; caption: string; width: number; height: number; focus?: string };

export type OpeningHours = {
  /** schema.org day names, e.g. ["Monday", "Tuesday"] */
  days: string[];
  opens: string;
  closes: string;
};

export type ModelId = "anatomy" | "implant" | "crown" | "alignment";

export type Treatment = {
  slug: string;
  name: string;
  /** Set to true only once the clinic confirms it offers this treatment. */
  confirmed: boolean;
  summary: string;
  overview: string[];
  steps: { title: string; text: string }[];
  questions: string[];
  /** Slugs of three other guides. */
  related: string[];
  image: "macro" | "implant" | "arch" | "crown" | "section" | "glass" | "portrait";
  model?: ModelId;
};
