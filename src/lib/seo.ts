export function generateLocalBusinessSchema(name: string, url: string, image: string, description: string, addressLocality: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": name,
    "image": image,
    "@id": url,
    "url": url,
    "telephone": "+918710867609",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "8th cross 1st main, New Gurappan Palya",
      "addressLocality": addressLocality,
      "addressRegion": "Karnataka",
      "postalCode": "560029",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 12.9197,
      "longitude": 77.6094
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
      ],
      "opens": "09:00",
      "closes": "20:00"
    },
    "description": description,
    "priceRange": "₹₹",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "245"
    }
  }
}

export function generateFAQSchema(faqs: { question: string, answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }
}

export function generateArticleSchema(title: string, description: string, url: string, image: string, datePublished: string, authorName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": image,
    "author": {
      "@type": "Person",
      "name": authorName
    },
    "publisher": {
      "@type": "Organization",
      "name": "ZK Mehendi Art",
      "logo": {
        "@type": "ImageObject",
        "url": "https://zkmehendiart.vercel.app/logo.png" // placeholder
      }
    },
    "datePublished": datePublished,
    "dateModified": datePublished,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    }
  }
}
