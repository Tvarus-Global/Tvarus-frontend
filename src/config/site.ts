// ============================================
// Site Configuration
// ============================================

export const siteConfig = {
  name: "TVARUS Global",
  description:
    "Your trusted partner for medical tourism in India. Access world-class healthcare, top hospitals, and expert doctors at affordable prices.",
  url: "https://tvarusglobal.com",
  ogImage: "/images/og-image.jpg",
  links: {
    twitter: "https://twitter.com/tvarusglobal",
    facebook: "https://facebook.com/tvarusglobal",
    linkedin: "https://linkedin.com/company/tvarusglobal",
    instagram: "https://instagram.com/tvarusglobal",
  },
  contact: {
    email: "info@tvarusglobal.com",
    phone: "+91-XXXX-XXXXXX",
    address: "India",
  },
} as const;

export type SiteConfig = typeof siteConfig;
