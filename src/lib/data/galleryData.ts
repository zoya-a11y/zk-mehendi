export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  categories: string[];
  occasion: string;
  style: string;
  difficulty: "Easy" | "Medium" | "Complex" | "Masterpiece";
  colorResult: string;
  artistNotes: string;
  likes: number;
  isVideo?: boolean;
}

export const galleryCategories = [
  "All", "Bridal", "Arabic", "Indian", "Pakistani", "Moroccan", "Minimal", 
  "Portrait", "Royal", "Floral", "Mandala", "Jewellery Style", "Kids", 
  "Feet", "Front Hand", "Back Hand", "Finger", "Festival", "Trending", 
  "Latest", "Most Viewed", "Most Saved"
];

// Temporarily export an empty array to prevent client components from crashing
// until they are updated to fetch from the API.
export const galleryData: GalleryItem[] = [];
