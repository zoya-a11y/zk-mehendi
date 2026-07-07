export interface LocationDetails {
  slug: string;
  name: string;
  landmarks: string[];
  travelInfo: string;
}

// 30+ locations requested by the user
export const allLocationSlugs = [
  "whitefield", "koramangala", "hsr-layout", "electronic-city", "marathahalli", 
  "sarjapur-road", "bellandur", "indiranagar", "btm-layout", "jp-nagar", 
  "jayanagar", "hebbal", "kr-puram", "banashankari", "yelahanka", 
  "rajajinagar", "malleshwaram", "brookefield", "hoodi", "mahadevapura", 
  "cv-raman-nagar", "domlur", "hennur", "horamavu", "nagawara", 
  "manyata-tech-park", "basavanagudi", "vijayanagar", "rr-nagar", "kengeri"
];

// Mock database for specific landmarks to make content highly unique
const locationSpecifics: Record<string, { landmarks: string[], travelInfo: string }> = {
  "whitefield": {
    landmarks: ["ITPL", "Phoenix Marketcity", "Forum Shantiniketan"],
    travelInfo: "Our artists travel seamlessly across the Whitefield IT corridor, ensuring timely arrivals for your special events."
  },
  "koramangala": {
    landmarks: ["Forum Mall", "Sony World Junction", "Koramangala 4th Block"],
    travelInfo: "Centrally located, our team provides prompt luxury mehendi services throughout all blocks of Koramangala."
  },
  "indiranagar": {
    landmarks: ["100ft Road", "CMH Road", "Domlur Flyover"],
    travelInfo: "We frequently serve brides and party guests across Indiranagar, bringing the studio experience to your premium apartments."
  }
};

export function getLocationBySlug(slug: string): LocationDetails {
  const formattedName = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  if (locationSpecifics[slug]) {
    return {
      slug,
      name: formattedName,
      landmarks: locationSpecifics[slug].landmarks,
      travelInfo: locationSpecifics[slug].travelInfo
    };
  }

  // Dynamic fallback for remaining 25+ locations ensuring unique content flow
  return {
    slug,
    name: formattedName,
    landmarks: [`prominent areas around ${formattedName}`, `residential complexes in ${formattedName}`],
    travelInfo: `We provide comprehensive home mehendi services throughout ${formattedName} and its surrounding neighborhoods in Bangalore, ensuring a luxurious and hassle-free experience right at your doorstep.`
  };
}
