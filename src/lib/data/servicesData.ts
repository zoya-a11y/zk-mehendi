export interface ServiceDetails {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  startingPrice: number;
  benefits: string[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const servicesData: ServiceDetails[] = [
  {
    slug: "bridal-mehendi",
    title: "Luxury Bridal Mehendi",
    shortDescription: "Intricate, bespoke full-hand and feet designs for the modern bride.",
    longDescription: "Our Luxury Bridal Mehendi service offers a completely personalized experience for your special day. From traditional Indian motifs to contemporary fusion art, we weave your unique love story into stunning henna patterns. We use 100% organic, triple-sifted Rajasthani henna for a deep, rich mahogany stain that lasts.",
    image: "/images/bridal%20mehendi1.png",
    startingPrice: 5000,
    benefits: [
      "Customized design consultation",
      "100% organic, chemical-free henna",
      "Deep, long-lasting maroon stain",
      "Complimentary aftercare kit"
    ],
    faqs: [
      { question: "How far in advance should I book?", answer: "We recommend booking at least 2-3 months in advance for the wedding season." },
      { question: "Do you travel to the venue?", answer: "Yes, luxury home and venue service across Bangalore is included in bridal packages." }
    ],
    seoTitle: "Best Bridal Mehendi Artist in Bangalore | Luxury Bridal Henna",
    seoDescription: "Book Bangalore's finest Bridal Mehendi artist for your wedding. Bespoke, intricate luxury bridal henna designs with a guaranteed rich stain."
  },
  {
    slug: "arabic-mehendi",
    title: "Elegant Arabic Mehendi",
    shortDescription: "Bold, flowing floral and vine patterns with elegant spacing.",
    longDescription: "Arabic Mehendi is defined by its elegance, utilizing negative space and bold, flowing floral and vine motifs. Perfect for engagements, festivals, or bridesmaids, this style is striking and modern. The thicker outlines ensure a vivid stain that stands out beautifully.",
    image: "/images/arabic%20mehendi.jpg",
    startingPrice: 1500,
    benefits: [
      "Modern, minimalist aesthetic",
      "Quick application time",
      "Bold, striking contrast",
      "Perfect for any occasion"
    ],
    faqs: [
      { question: "Can Arabic mehendi be applied on feet?", answer: "Absolutely. Arabic trails look exceptionally elegant on feet." },
      { question: "How long does it take to dry?", answer: "The bolder lines may take about 45 minutes to an hour to dry completely." }
    ],
    seoTitle: "Premium Arabic Mehendi Artist in Bangalore | Modern Henna",
    seoDescription: "Experience elegant, bold Arabic mehendi designs in Bangalore. Perfect for festivals, bridesmaids, and engagements. Book your session today."
  },
  {
    slug: "baby-shower-mehendi",
    title: "Baby Shower Mehendi",
    shortDescription: "Safe, natural, and celebratory designs for the mom-to-be.",
    longDescription: "Celebrate motherhood with our specially curated Baby Shower Mehendi services. We understand that safety is paramount, which is why we strictly use 100% natural, essential-oil-free organic henna. Choose from beautiful mandalas, floral patterns, or custom baby-themed motifs to mark this joyous occasion.",
    image: "/images/Baby%20Shower%20Mehendi.jpg",
    startingPrice: 2000,
    benefits: [
      "Pregnancy-safe organic henna",
      "No chemical preservatives",
      "Comfortable home service",
      "Custom maternal motifs"
    ],
    faqs: [
      { question: "Is the henna safe for pregnancy?", answer: "Yes, we use a special paste mixed only with water, lemon, and sugar for expecting mothers, avoiding strong essential oils." },
      { question: "Do you apply mehendi on the belly?", answer: "Yes, belly mandalas are very popular and completely safe." }
    ],
    seoTitle: "Safe Baby Shower Mehendi Artist Bangalore | Mom To Be Henna",
    seoDescription: "Book pregnancy-safe organic mehendi for your baby shower in Bangalore. Beautiful maternity mandalas and elegant hand designs."
  },
  {
    slug: "moroccan-mehendi",
    title: "Geometric Moroccan Mehendi",
    shortDescription: "Striking geometric patterns and tribal motifs from North Africa.",
    longDescription: "Moroccan mehendi breaks away from traditional floral patterns, focusing instead on striking geometric shapes, clean lines, and tribal motifs. This unisex style is highly contemporary and perfect for those looking for something unique, edgy, and profoundly symbolic.",
    image: "/images/Geometric%20Moroccan%20Mehendi1.jpg",
    startingPrice: 1800,
    benefits: [
      "Unique geometric aesthetic",
      "Unisex appeal",
      "Contemporary and edgy",
      "Sharp, precise linework"
    ],
    faqs: [
      { question: "Is Moroccan mehendi suitable for brides?", answer: "Yes, contemporary brides who prefer modern, non-floral aesthetics love the Moroccan style." },
      { question: "How intricate is it?", answer: "While it lacks shading, the precision required for perfect geometric symmetry makes it highly skilled work." }
    ],
    seoTitle: "Moroccan Mehendi Artist Bangalore | Geometric Tribal Henna",
    seoDescription: "Get striking geometric Moroccan mehendi designs in Bangalore. Perfect for a contemporary, edgey, and unique henna experience."
  },
  {
    slug: "engagement-mehendi",
    title: "Engagement Mehendi",
    shortDescription: "Elegant patterns to celebrate your ring ceremony.",
    longDescription: "Our Engagement Mehendi service is designed to make your ring ceremony truly memorable. We offer elegant, semi-bridal patterns that beautifully frame your hands without overwhelming the delicacy of your engagement ring. Enjoy a personalized session with our expert artists.",
    image: "/images/engagement%20mehendi.jpg",
    startingPrice: 3000,
    benefits: [
      "Semi-bridal elegant designs",
      "Focus on the ring finger placement",
      "Organic, stain-guaranteed henna",
      "Customizable patterns"
    ],
    faqs: [
      { question: "How is it different from bridal mehendi?", answer: "Engagement mehendi is generally less intricate and covers less area (usually till the mid-forearm) to keep the focus on the ring." }
    ],
    seoTitle: "Engagement Mehendi Artist Bangalore | Ring Ceremony Henna",
    seoDescription: "Book elegant engagement mehendi designs in Bangalore. Perfect semi-bridal henna for your ring ceremony."
  },
  {
    slug: "festival-mehendi",
    title: "Festival Mehendi",
    shortDescription: "Celebrate Eid, Diwali, and Teej with traditional art.",
    longDescription: "Embrace the joy of festivals with our specially curated Festival Mehendi designs. Whether it's Eid, Diwali, Karva Chauth, or Teej, our traditional and contemporary motifs add a festive sparkle to your celebrations. We offer quick, beautiful applications perfect for busy festive days.",
    image: "/images/festival%20mehendi.jpg",
    startingPrice: 1000,
    benefits: [
      "Festive traditional motifs",
      "Quick application time",
      "Affordable packages",
      "Group booking discounts"
    ],
    faqs: [
      { question: "Do you take group bookings for festivals?", answer: "Yes, we offer special packages for group bookings during major festivals." }
    ],
    seoTitle: "Festival Mehendi Artist Bangalore | Eid & Diwali Henna",
    seoDescription: "Get beautiful festive mehendi designs for Eid, Diwali, and Karva Chauth in Bangalore."
  },
  {
    slug: "party-mehendi",
    title: "Party Mehendi",
    shortDescription: "Minimalist and stylish designs for any occasion.",
    longDescription: "Stand out at your next event with our Party Mehendi service. We focus on modern, minimalist, and highly stylish designs that act as temporary tattoos or jewelry. Perfect for birthdays, anniversaries, or casual get-togethers.",
    image: "/images/luxury%20mehendi.jpg",
    startingPrice: 800,
    benefits: [
      "Modern, minimalist styling",
      "Tattoo-style temporary henna",
      "Fast application",
      "Perfect for casual events"
    ],
    faqs: [
      { question: "Can I choose my own design?", answer: "Absolutely. You can show us any reference image or choose from our extensive portfolio." }
    ],
    seoTitle: "Party Mehendi Artist Bangalore | Minimalist Henna Designs",
    seoDescription: "Book modern, minimalist party mehendi in Bangalore. Stylish henna designs for birthdays and events."
  }
];

// Helper to simulate the 30+ pages seamlessly by providing fallback logic 
// for slugs not explicitly defined above, ensuring the app scales instantly.
const commonBenefits = [
  "100% organic, chemical-free henna",
  "Professional home service available",
  "Long-lasting rich stain",
  "Expert application by senior artists"
];

const fallbackImageMap: Record<string, string> = {
  "indian-mehendi": "/images/indian%20mehendi.png",
  "pakistani-mehendi": "/images/pakistani%20mehendi.jpg",
  "minimal-mehendi": "/images/minimal%20mehendi.png",
  "royal-bridal-mehendi": "/images/bridal%20mehendi1.png",
  "wedding-mehendi": "/images/wedding%20mehendi.jpg",
  "mom-to-be-mehendi": "/images/mom%20to%20be.jpg",
  "godh-bharai-mehendi": "/images/godh%20bharai.jpg",
  "kids-mehendi": "/images/kids%20mehendi.jpg",
  "corporate-event-mehendi": "/images/corporate%20mehendi.png",
  "eid-mehendi": "/images/eid%20mehendi.jpg",
  "karva-chauth-mehendi": "/images/karwachat%20mehendi.jpg",
  "diwali-mehendi": "/images/diwali%20mehendi.webp",
  "teej-mehendi": "/images/teej%20mehendi.jpg",
};

export function getServiceBySlug(slug: string): ServiceDetails {
  const found = servicesData.find(s => s.slug === slug);
  if (found) return found;

  // Dynamic fallback generator for the remaining 25+ requested slugs
  const formattedTitle = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return {
    slug,
    title: `Premium ${formattedTitle}`,
    shortDescription: `Experience luxury ${formattedTitle.toLowerCase()} crafted with precision and organic henna.`,
    longDescription: `Welcome to our exclusive ${formattedTitle} service. At ZK Mehendi Art, we specialize in delivering a luxury experience tailored specifically for this style. Our expert artists meticulously craft every detail, ensuring the design perfectly complements your occasion. Using our signature organic henna blend, we guarantee a safe application and a stunning, dark stain that will turn heads across Bangalore.`,
    image: fallbackImageMap[slug] || "/images/mehendi.jpg",
    startingPrice: 2000,
    benefits: commonBenefits,
    faqs: [
      { question: `What is included in the ${formattedTitle} package?`, answer: "The package includes consultation, customized design application, and a complimentary aftercare kit." },
      { question: "Do you offer home service for this?", answer: "Yes, our premium home service in Bangalore covers this package." }
    ],
    seoTitle: `${formattedTitle} Artist in Bangalore | Luxury Henna`,
    seoDescription: `Book the best ${formattedTitle.toLowerCase()} services in Bangalore. Premium designs, organic henna, and professional home service by ZK Mehendi Art.`
  };
}

export const allServiceSlugs = [
  "bridal-mehendi", "arabic-mehendi", "indian-mehendi", "pakistani-mehendi", 
  "moroccan-mehendi", "minimal-mehendi", "royal-bridal-mehendi", 
  "engagement-mehendi", "wedding-mehendi", "baby-shower-mehendi", "mom-to-be-mehendi", 
  "godh-bharai-mehendi", "kids-mehendi", "party-mehendi", "corporate-event-mehendi", 
  "eid-mehendi", "karva-chauth-mehendi", "diwali-mehendi", "teej-mehendi"
];
