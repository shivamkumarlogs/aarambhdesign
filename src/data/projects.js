export const PROJECT_CATEGORIES = [
  "All",
  "Residential",
  "Hospitality",
  "Styling",
];

export const projects = [
  {
    slug: "vasant-vihar-residence",
    title: "Vasant Vihar Residence",
    category: "Residential",
    location: "Vasant Vihar, New Delhi",
    year: "2026",
    area: "4,800 sq. ft.",
    scope: "Full-Service Interior Architecture & Furnishing",
    featured: true,
    coverImage: {
      src: "/images/projects/vasant-vihar-residence/cover.jpg",
      alt: "Sunlit living room with limestone fireplace and custom oak millwork",
      aspectRatio: "4/5",
    },
    summary:
      "Honed travertine, lime-washed walls, and custom teak joinery designed for multi-generational living in South Delhi.",
    narrative: [
      "Set along a tree-lined avenue in Vasant Vihar, this 4,800 sq. ft. residence was reimagined to slow down the rhythm of city life. By opening structural partitions along the south facade, natural daylight now moves uninterrupted from the formal salon through to the family dining room.",
      "Material restraint defines every room: lime-washed walls soften afternoon glare, while custom Burmese teak and fluted oak joinery conceal everyday storage. Tactile bouclé, raw silk drapery, and hand-knotted rugs anchor the spaces.",
    ],
    details: [
      { label: "Location", value: "Vasant Vihar, New Delhi" },
      { label: "Area", value: "4,800 sq. ft." },
      { label: "Scope", value: "Turnkey Interior Architecture" },
      { label: "Year", value: "2026" },
    ],
    gallery: [
      {
        src: "/images/projects/vasant-vihar-residence/gallery-1.jpg",
        alt: "Dining space with sculptural timber table and linen pendant",
        layout: "full",
        aspectRatio: "3/2",
      },
      {
        src: "/images/projects/vasant-vihar-residence/gallery-2.jpg",
        alt: "Primary suite with upholstered headboard and warm plaster walls",
        layout: "half",
        aspectRatio: "4/5",
      },
      {
        src: "/images/projects/vasant-vihar-residence/gallery-3.jpg",
        alt: "Powder room with monolithic travertine basin and bronze fixtures",
        layout: "half",
        aspectRatio: "4/5",
      },
    ],
  },
  {
    slug: "camellias-sky-home",
    title: "The Camellias Sky Home",
    category: "Residential",
    location: "DLF Phase 5, Gurugram",
    year: "2025",
    area: "6,200 sq. ft.",
    scope: "Interior Architecture, Custom Millwork & Art Curation",
    featured: true,
    coverImage: {
      src: "/images/projects/camellias-sky-home/cover.jpg",
      alt: "Elevated apartment lounge overlooking golf course greens",
      aspectRatio: "4/5",
    },
    summary:
      "An airy sky residence balancing panoramic golf-course views with intimate, gallery-grade material compositions.",
    narrative: [
      "Perched high above Gurugram, this residence was designed for a family of art collectors who wanted their home to feel grounded despite its altitude. We introduced brushed bronze portals, smoked walnut paneling, and low-slung seating to frame the horizon without competing with it.",
      "Each suite carries a subtle tonal shift—from warm alabaster in the living gallery to deep espresso timber in the private study—creating a calm cadence from day to evening.",
    ],
    details: [
      { label: "Location", value: "DLF Phase 5, Gurugram" },
      { label: "Area", value: "6,200 sq. ft." },
      { label: "Scope", value: "Interior Architecture & Curation" },
      { label: "Year", value: "2025" },
    ],
    gallery: [
      {
        src: "/images/projects/camellias-sky-home/gallery-1.jpg",
        alt: "Living gallery with custom modular sofa and stone coffee table",
        layout: "full",
        aspectRatio: "3/2",
      },
      {
        src: "/images/projects/camellias-sky-home/gallery-2.jpg",
        alt: "Private study with smoked walnut shelving",
        layout: "half",
        aspectRatio: "4/5",
      },
      {
        src: "/images/projects/camellias-sky-home/gallery-3.jpg",
        alt: "Kitchen island in honed quartzite with bronze hardware",
        layout: "half",
        aspectRatio: "4/5",
      },
    ],
  },
  {
    slug: "mehrauli-atelier-cafe",
    title: "Mehrauli Atelier & Tea Room",
    category: "Hospitality",
    location: "Mehrauli, New Delhi",
    year: "2025",
    area: "2,100 sq. ft.",
    scope: "Spatial Concept, Custom Furniture & Lighting",
    featured: true,
    coverImage: {
      src: "/images/projects/mehrauli-atelier-cafe/cover.jpg",
      alt: "Intimate tea room with arched lime-plaster niches and stone counter",
      aspectRatio: "3/2",
    },
    summary:
      "A restored courtyard structure pairing curved plaster niches with warm brass sconces and stone counters.",
    narrative: [
      "Tucked inside a restored courtyard structure in Mehrauli, this tea room and design atelier celebrates slow hospitality. Curved plaster niches display artisanal ceramics while custom cane-and-teak seating invites unhurried conversation.",
      "Warm indirect cove lighting and handmade brass sconces transition the room seamlessly from sunlit mornings to intimate evening tastings.",
    ],
    details: [
      { label: "Location", value: "Mehrauli, New Delhi" },
      { label: "Area", value: "2,100 sq. ft." },
      { label: "Scope", value: "Hospitality Interiors & Lighting" },
      { label: "Year", value: "2025" },
    ],
    gallery: [
      {
        src: "/images/projects/mehrauli-atelier-cafe/gallery-1.jpg",
        alt: "Stone tasting counter with custom timber stools",
        layout: "full",
        aspectRatio: "3/2",
      },
      {
        src: "/images/projects/mehrauli-atelier-cafe/gallery-2.jpg",
        alt: "Courtyard seating nook with linen cushions",
        layout: "half",
        aspectRatio: "4/5",
      },
      {
        src: "/images/projects/mehrauli-atelier-cafe/gallery-3.jpg",
        alt: "Ceramic display niche in warm plaster",
        layout: "half",
        aspectRatio: "4/5",
      },
    ],
  },
  {
    slug: "chhatarpur-courtyard-villa",
    title: "Chhatarpur Courtyard Villa",
    category: "Styling",
    location: "Chhatarpur, New Delhi",
    year: "2025",
    area: "7,500 sq. ft.",
    scope: "Furnishing, Soft Furnishings & Object Styling",
    featured: false,
    coverImage: {
      src: "/images/projects/chhatarpur-courtyard-villa/cover.jpg",
      alt: "Courtyard veranda styled with teak lounge chairs and woven textiles",
      aspectRatio: "4/5",
    },
    summary:
      "Bespoke furniture curation, textile layering, and art placement for a sprawling farmhouse retreat.",
    narrative: [
      "Brought in after architectural completion, our team softened the expansive stone volumes of this Chhatarpur villa through custom-proportioned seating, hand-woven dhurries, and curated sculptural objects.",
      "Indoor-outdoor continuity was achieved with weather-resilient teak and natural linen upholstery that echoes the surrounding gardens.",
    ],
    details: [
      { label: "Location", value: "Chhatarpur, New Delhi" },
      { label: "Area", value: "7,500 sq. ft." },
      { label: "Scope", value: "Furnishing & Styling" },
      { label: "Year", value: "2025" },
    ],
    gallery: [
      {
        src: "/images/projects/chhatarpur-courtyard-villa/gallery-1.jpg",
        alt: "Main pavilion living area with oversized linen sofas",
        layout: "full",
        aspectRatio: "3/2",
      },
      {
        src: "/images/projects/chhatarpur-courtyard-villa/gallery-2.jpg",
        alt: "Styled console vignette with travertine lamp and ceramics",
        layout: "half",
        aspectRatio: "4/5",
      },
      {
        src: "/images/projects/chhatarpur-courtyard-villa/gallery-3.jpg",
        alt: "Guest suite with hand-loomed wool rug",
        layout: "half",
        aspectRatio: "4/5",
      },
    ],
  },
];

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}

export function getNextProject(currentSlug) {
  const index = projects.findIndex((project) => project.slug === currentSlug);
  if (index === -1) return projects[0] ?? null;
  return projects[(index + 1) % projects.length];
}
