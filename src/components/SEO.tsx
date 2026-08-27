import React, { useEffect } from 'react';
import { contactInfo } from '../data/content';

interface SEOProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title = "The Kaathal Kampany | Event Photography & Films",
  description = "The Kaathal Kampany creates cinematic wedding films, event photography, videography, 360° VR experiences and drone visuals across India.",
  url = "https://kaathalkampany.com",
  image = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200"
}) => {
  useEffect(() => {
    document.title = title;
    
    const updateMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`) || document.querySelector(`meta[property="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        if (name.startsWith('og:')) {
          element.setAttribute('property', name);
        } else {
          element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('description', description);
    updateMeta('og:title', title);
    updateMeta('og:description', description);
    updateMeta('og:image', image);
    updateMeta('og:url', url);
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', image);

    // Inject JSON-LD Schema
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": contactInfo.companyName,
      "description": contactInfo.tagline,
      "image": image,
      "priceRange": "$$$",
      "areaServed": contactInfo.coverageAreas,
      "knowsAbout": [
        "Event Photography",
        "Cinematic Wedding Films",
        "360 VR Video",
        "Drone Cinematography"
      ],
      "email": contactInfo.email,
      "telephone": contactInfo.phone || "+919876543210"
    };

    let scriptTag = document.getElementById('jsonld-schema');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'jsonld-schema';
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(schemaData);

  }, [title, description, url, image]);

  return null;
};
