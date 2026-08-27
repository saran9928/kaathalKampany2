import { PortfolioItem, ServiceItem, AdditionalService, TestimonialItem, BusinessContactInfo } from '../types';

export const contactInfo: BusinessContactInfo = {
  companyName: "The Kaathal Kampany",
  descriptor: "Event Photography & Films",
  tagline: "We don't just capture what happened. We capture how it felt.",
  phone: undefined, // Add real phone number when available
  whatsappNumber: "919876543210", // Editable sample number
  email: "hello@kaathalkampany.com", // Editable sample email
  instagramUrl: "https://instagram.com", // Editable social URL
  youtubeUrl: "https://youtube.com", // Editable social URL
  facebookUrl: undefined, // Hidden until real URL provided
  coverageAreas: [
    "Kerala",
    "Tamil Nadu",
    "Karnataka",
    "Goa",
    "Mumbai",
    "Delhi",
    "Hyderabad",
    "Bengaluru",
    "Chennai",
    "And Beyond"
  ]
};

export const servicesData: ServiceItem[] = [
  {
    id: "photography",
    number: "01",
    title: "Photography",
    subheading: "The moments you remember. The details you almost missed.",
    description: "Capture candid moments, portraits, emotions, people and details that make an event unique. We stay attentive to the spontaneous glances, unscripted tears, and quiet connections.",
    details: [
      "Candid & Editorial Stills",
      "Signature Bride & Groom Portraits",
      "Family & Ritual Documentation",
      "Architectural & Décor Details",
      "High-Resolution Color Graded Masters"
    ],
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200",
    isActive: true
  },
  {
    id: "videography",
    number: "02",
    title: "Cinematic Videography",
    subheading: "Your day, turned into a story.",
    description: "Create cinematic films that preserve the atmosphere, people and emotions of the event. Styled like fine art cinema with custom musical scoring, sound design, and emotional pacing.",
    details: [
      "Feature-Length Wedding Films",
      "Cinematic Teaser & Highlight Reels",
      "Same-Day Edit Showcases",
      "Speeches & Vow Audio Mastering",
      "4K Ultra HD Master Delivery"
    ],
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=1200",
    isActive: true
  },
  {
    id: "vr-360",
    number: "03",
    title: "360° VR Video",
    subheading: "Step back into the moment.",
    description: "Create immersive 360° visual experiences that allow people to revisit the event from every angle. Feel like you are standing back in the middle of the mandap or dance floor years later.",
    details: [
      "Interactive 360° Spatial Video",
      "VR Headset Compatible Masters",
      "Immersive Mandap & Ceremony Capture",
      "Interactive Web Viewer Experience",
      "Spatial Audio Recording"
    ],
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269bc1bd?auto=format&fit=crop&q=80&w=1200",
    isActive: true
  },
  {
    id: "drone",
    number: "04",
    title: "Drone Cinematography",
    subheading: "See the celebration from a different perspective.",
    description: "Capture cinematic aerial footage of venues, celebrations and large-scale events. From coastal backwaters to heritage palaces, we elevate your visual narrative from above.",
    details: [
      "Licensed Aerial Videography",
      "4K Drone Venue Fly-Throughs",
      "Grand Barat & Procession Coverage",
      "Landscape & Sunset Visual Compositions",
      "Smooth Cinema-Grade Stabilization"
    ],
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1200",
    isActive: true
  }
];

export const additionalServicesData: AdditionalService[] = [
  { name: "Candid Photography", category: "Photography", description: "Unscripted, raw emotional captures.", isActive: true },
  { name: "Traditional Photography", category: "Photography", description: "Comprehensive ceremonial coverage.", isActive: true },
  { name: "Pre-Wedding Photography", category: "Photography", description: "Editorial couple portraits prior to the wedding.", isActive: true },
  { name: "Pre-Wedding Films", category: "Cinematography", description: "Cinematic story films filmed on location.", isActive: true },
  { name: "Wedding Highlight Films", category: "Cinematography", description: "3-5 minute emotional highlights.", isActive: true },
  { name: "Full Wedding Films", category: "Cinematography", description: "Comprehensive document of the entire ceremony.", isActive: true },
  { name: "Corporate Event Photography", category: "Corporate", description: "Keynote, gala, and brand event stills.", isActive: true },
  { name: "Corporate Event Videography", category: "Corporate", description: "After-movies and executive visual recaps.", isActive: true },
  { name: "Event Reels", category: "Social Content", description: "Vertical videos optimized for social media.", isActive: true },
  { name: "Social Media Content", category: "Social Content", description: "Real-time story captures & fast turnaround deliverables.", isActive: true },
  { name: "Same-Day Edits", category: "Cinematography", description: "Teaser film played live during evening reception.", isActive: true },
  { name: "Live Streaming", category: "Broadcast", description: "Multi-cam HD live streaming for distant guests.", isActive: true },
  { name: "Photo Albums", category: "Print", description: "Handcrafted fine art luxury photo albums.", isActive: true },
  { name: "Photo Booth", category: "Interactive", description: "Studio lighting setup for guest portraits.", isActive: false },
  { name: "Destination Event Coverage", category: "Specialty", description: "End-to-end travel photography crew across India.", isActive: true }
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "kerala-coastal-wedding",
    slug: "a-wedding-in-kerala",
    title: "A Wedding in Kerala",
    category: "Weddings",
    location: "Kerala",
    date: "November 2025",
    shortDescription: "An intimate backwater celebration framed by coconut groves, brass lamps, and timeless traditions.",
    fullStory: "Amidst the serene backwaters of Vembanad Lake, this celebration brought together two families in a ceremony rich with emotion and heritage. From the quiet morning prep with traditional Kasavu silk drapes to the joyous evening laughter under festoon lights, every second was documented with editorial reverence.",
    coverImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200",
    aspectRatio: "portrait",
    featured: true,
    featuredStory: true,
    servicesProvided: ["Photography", "Cinematic Videography", "Drone Cinematography"],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200", caption: "The sacred moment during the morning ceremony", aspectRatio: "portrait" },
      { url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200", caption: "Detailed bride portraits amidst morning sunlight", aspectRatio: "landscape" },
      { url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200", caption: "Floral decor details at sunset lakefront venue", aspectRatio: "square" },
      { url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1200", caption: "Joyous laughter during family blessings", aspectRatio: "portrait" },
      { url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=1200", caption: "First dance under the starlight canopy", aspectRatio: "landscape" }
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    droneFootageUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    hasDrone: true,
    hasVR: true,
    vrExperienceUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1600"
  },
  {
    id: "royal-palace-udaipur",
    slug: "udaipur-heritage-monsoon",
    title: "Heritage Ceremony in Udaipur",
    category: "Weddings",
    location: "Rajasthan",
    date: "December 2025",
    shortDescription: "Grandeur, royal architecture, and golden hour light over Lake Pichola.",
    fullStory: "Set inside a 400-year-old palace overlooking calm waters, this wedding combined majestic regal architecture with deeply personal family moments. Our team captured the grandeur from the sky with drone cinematography while maintaining an intimate, candid perspective on the ground.",
    coverImage: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1200",
    aspectRatio: "landscape",
    featured: true,
    servicesProvided: ["Photography", "Cinematic Videography", "360° VR Video"],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1200", caption: "Royal palace courtyard bathed in sunset gold", aspectRatio: "landscape" },
      { url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200", caption: "Handwoven bridal attire and traditional jewellery", aspectRatio: "portrait" },
      { url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=1200", caption: "Groom procession with traditional folk musicians", aspectRatio: "landscape" }
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    hasVR: true
  },
  {
    id: "goa-coastal-sunset",
    slug: "coastal-vows-in-goa",
    title: "Coastal Sunset Vows",
    category: "Weddings",
    location: "Goa",
    date: "January 2026",
    shortDescription: "Barefoot elegance, ocean breezes, and golden light on the Arabian coast.",
    fullStory: "A serene sunset beach wedding where ocean waves provided the backdrop. Unpretentious, warm, and filled with soulful acoustic melodies.",
    coverImage: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200",
    aspectRatio: "portrait",
    featured: true,
    servicesProvided: ["Photography", "Drone Cinematography"],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200", caption: "Sunset vows by the coastline", aspectRatio: "portrait" },
      { url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200", caption: "Candlelit beach reception dinner", aspectRatio: "landscape" }
    ],
    hasDrone: true
  },
  {
    id: "bengaluru-creative-gala",
    slug: "design-conclave-bengaluru",
    title: "Leadership Summit & Gala",
    category: "Corporate",
    location: "Bengaluru",
    date: "February 2026",
    shortDescription: "Sleek lighting, executive keynotes, and high-energy networking stills.",
    fullStory: "Documenting high-profile tech and design leaders with sharp, editorial precision. Capturing crisp keynote presentations and candid after-hours conversations.",
    coverImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
    aspectRatio: "landscape",
    featured: false,
    servicesProvided: ["Photography", "Cinematic Videography"],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200", caption: "Main auditorium atmosphere during keynote", aspectRatio: "landscape" },
      { url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1200", caption: "Executive panel discussion Stills", aspectRatio: "portrait" }
    ]
  },
  {
    id: "prewedding-munnar-mist",
    slug: "mist-and-mountains-munnar",
    title: "Mist & Mountains Pre-Wedding Film",
    category: "Pre-Weddings",
    location: "Munnar, Kerala",
    date: "January 2026",
    shortDescription: "Rolling tea gardens, morning mist, and cinematic editorial storytelling.",
    fullStory: "Filmed over two cold misty dawns in Western Ghats. Raw, romantic visual poetry that feels straight out of an art film.",
    coverImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1200",
    aspectRatio: "tall",
    featured: true,
    servicesProvided: ["Cinematic Videography", "Photography"],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1200", caption: "Dawn mist rising over tea plantations", aspectRatio: "tall" },
      { url: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=1200", caption: "Quiet moment along mountain trail", aspectRatio: "landscape" }
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: "mumbai-anniversary-gala",
    slug: "heritage-celebration-mumbai",
    title: "Heritage 50th Anniversary Gala",
    category: "Celebrations",
    location: "Mumbai",
    date: "February 2026",
    shortDescription: "A milestone family reunion filled with multi-generational stories and timeless portraits.",
    fullStory: "Fifty years of love commemorated in a classic art-deco ballroom. Every hug, toast, and dance step was captured for the family archive.",
    coverImage: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200",
    aspectRatio: "square",
    featured: false,
    servicesProvided: ["Photography", "Cinematic Videography", "360° VR Video"],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200", caption: "Grand ballroom decor lighting", aspectRatio: "square" }
    ]
  }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "testimonial-1",
    quote: "Looking through our wedding film and photo gallery felt like stepping back into the happiest days of our lives. The Kaathal Kampany didn't just photograph our wedding — they caught every quiet emotion we thought nobody noticed.",
    clientName: "Ananya & Siddharth",
    eventType: "Destination Wedding",
    location: "Kochi, Kerala",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
    isActive: true
  },
  {
    id: "testimonial-2",
    quote: "Their team worked with such quiet, artistic grace. They were never intrusive, yet they captured the most cinematic, heartfelt shots of our family.",
    clientName: "Meera & Rahul",
    eventType: "Heritage Wedding",
    location: "Udaipur, Rajasthan",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    isActive: true
  },
  {
    id: "testimonial-3",
    quote: "The 360° VR video experience of our mandap ceremony was unbelievable. Reliving our wedding day with a VR headset with our grandparents made them cry all over again.",
    clientName: "Kavya & Arjun",
    eventType: "Coastal Wedding",
    location: "Goa",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300",
    isActive: true
  }
];
