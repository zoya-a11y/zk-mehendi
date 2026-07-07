const fs = require('fs');
const files = fs.readdirSync('public/gallery_media');
let newGalleryData = [];
let idCounter = 1;
for (const file of files) {
  const isVideo = file.endsWith('.mp4');
  newGalleryData.push({
    id: 'gd-' + String(idCounter).padStart(3, '0'),
    title: isVideo ? 'Mehendi Design Video' : 'Mehendi Design',
    description: 'Beautiful mehendi design by ZK Mehendi.',
    image: '/gallery_media/' + file,
    categories: ['Bridal', 'Trending'],
    occasion: 'Wedding',
    style: 'Indian Traditional',
    difficulty: 'Medium',
    timeRequired: '2 Hours',
    colorResult: 'Dark Maroon',
    artistNotes: '',
    likes: Math.floor(Math.random() * 1000) + 100,
    isVideo: isVideo
  });
  idCounter++;
}

const fileContent = `export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  categories: string[];
  occasion: string;
  style: string;
  difficulty: "Easy" | "Medium" | "Complex" | "Masterpiece";
  timeRequired: string;
  colorResult: string;
  artistNotes: string;
  likes: number;
  isVideo?: boolean;
}

export const galleryData: GalleryItem[] = ${JSON.stringify(newGalleryData, null, 2)};

export const galleryCategories = [
  "All", "Bridal", "Arabic", "Indian", "Pakistani", "Moroccan", "Minimal", 
  "Portrait", "Royal", "Floral", "Mandala", "Jewellery Style", "Kids", 
  "Feet", "Front Hand", "Back Hand", "Finger", "Festival", "Trending", 
  "Latest", "Most Viewed", "Most Saved"
];
`;

fs.writeFileSync('src/lib/data/galleryData.ts', fileContent);
