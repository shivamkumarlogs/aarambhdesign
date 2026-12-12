export const siteConfig = {
  name: "Aarambh Design",
  tagline: "Homes styled to feel like yours.",
  serviceArea: "Delhi NCR — New Delhi · Gurugram · Noida · Chhatarpur",
  email: "studio@aarambhdesign.com",
  whatsapp: {
    number: "919810000000", // TODO: client ka real number
    display: "+91 98100 00000",
    defaultMessage:
      "Hello Aarambh Design, I would like to discuss a home styling project.",
  },
  instagram: {
    handle: "@aarambhdesign",
    url: "https://instagram.com/aarambhdesign",
  },
  navLinks: [
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
  ],
  ctaLink: {
    label: "Start a project",
    href: "/inquire",
  },
  home: {
    hero: {
      title: "Homes styled to feel like yours.",
      subtitle:
        "Complete home interiors, room makeovers and styling for every corner of your home",
      primaryCta: { label: "Start a project", href: "/inquire" },
      image: {
        src: "/images/projects/vasant-vihar-residence/hero.jpg",
        alt: "Sunlit living room styled by Aarambh Design in Vasant Vihar",
      },
    },
    intro: {
      title: "A mindful beginning for every room.",
      body: "We style homes so every space feels personal, warm and beautifully considered.",
      slider: {
        placeholder: false,
        before: {
          src: "/images/intro/before.jpg",
          alt: "Empty living room before the makeover",
        },
        after: {
          src: "/images/intro/after.jpg",
          alt: "Living room after styling by Aarambh Design",
        },
        caption: "Living room makeover",
      },
    },
    featuredHeading: {
      title: "Recent homes and makeovers.",
      cta: { label: "View All Projects", href: "/projects" },
    },
    ctaBanner: {
      title: "Ready to refresh your home, or one room of it?",
      subtitle:
        "Tell us what you have in mind, from a complete home to a festive setup. We will take it from there.",
      cta: { label: "Start a project", href: "/inquire" },
    },
  },
  about: {
    title: "A home styling studio with a personal touch.",
  lead: "We create warm, personal interiors that feel good every day and look beautiful in every season.",
  paragraphs: [
    "Aarambh Design works with homeowners and families to turn houses into homes, from a single room to the whole house.",
    "Our approach is simple: understand how you live, then design and style spaces that reflect it. From full-home interiors to a single tablescape, every detail is considered.",
  ],
    portrait: {
      src: "/images/studio/founder.jpg",
      alt: "Founder of Aarambh Design in the New Delhi studio",
      caption: "Aarambh Design, New Delhi",
    },
    principles: [
      {
        title: "Personal Before Trendy",
        description:
          "Your home should reflect you, not a catalogue. We style around your taste, habits and family.",
      },
      {
        title: "Every Detail Counts",
        description:
          "Cushions, tableware, lighting and art are placed with care, because small things shape how a room feels.",
      },
      {
        title: "Made for Every Season",
        description:
          "Homes change with festivals and seasons. We help you refresh yours, again and again.",
      },
    ],
  },
  services: {
    title: "From a complete home to a single table.",
    subtitle:
      "Choose a full-home transformation or a focused refresh. Every project starts with a conversation.",
    tiers: [
      {
        id: "complete-home",
        title: "Complete Home Interiors",
        summary:
          "End-to-end interiors for your entire home, from concept and layout to furnishing and final styling.",
        idealFor: "New homes and full home transformations",
      },
      {
        id: "room-makeovers",
        title: "Room Makeovers",
        summary:
          "A complete refresh of one room, such as a living room, bedroom or study, with a cohesive new look.",
        idealFor: "Rooms that need a new direction",
      },
      {
        id: "styling",
        title: "Styling",
        summary:
          "Styling for any part of your home, including shelves, consoles, entryways and corners.",
        idealFor: "Homes that need the finishing touches",
      },
      {
        id: "tablescaping",
        title: "Tablescaping",
        summary:
          "Beautifully set tables for dinners, gatherings and celebrations.",
        idealFor: "Hosts and special occasions",
      },
      {
        id: "festive-decor",
        title: "Festive Decor",
        summary:
          "Home decor for Diwali, weddings, Christmas and every festival in between.",
        idealFor: "Festivals and family celebrations",
      },
      {
        id: "seasonal-makeovers",
        title: "Season-Specific Makeovers",
        summary:
          "A fresh look for summer, monsoon or winter, with colours, textiles and accents that suit the season.",
        idealFor: "Homeowners who love a seasonal refresh",
      },
    ],
    process: [
      {
        step: "01",
        title: "Consultation",
        description:
          "We discuss your home, your taste, your timeline and what you would like to change.",
      },
      {
        step: "02",
        title: "Concept",
        description:
          "Mood, colour and material direction, shared as a clear visual proposal.",
      },
      {
        step: "03",
        title: "Sourcing & Planning",
        description:
          "We shortlist furniture, decor and accessories, and plan how everything comes together.",
      },
      {
        step: "04",
        title: "Styling & Installation",
        description:
          "We set up and style the space so it is ready for you to enjoy.",
      },
    ],
  },
  inquiry: {
    title: "Tell us about your space.",
    subtitle:
      "Share a few details below and we will get in touch to discuss your project.",
    projectTypes: [
      "Complete Home Interiors",
      "Room Makeover",
      "Styling",
      "Tablescaping",
      "Festive Decor",
      "Season-Specific Makeover",
    ],
    scopes: ["One room", "Multiple rooms", "Entire home", "A table or corner"],
  },
};
