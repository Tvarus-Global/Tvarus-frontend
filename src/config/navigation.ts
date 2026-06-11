import type { NavItem } from "@/types";

// ============================================
// Navigation Configuration
// ============================================

export const mainNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Treatments",
    href: "/treatments",
    children: [
      { label: "All Treatments", href: "/treatments" },
      { label: "Second Opinion", href: "/second-opinion" },
    ],
  },
  { label: "Hospitals", href: "/hospitals" },
  { label: "Doctors", href: "/doctors" },
  {
    label: "Services",
    href: "/patient-services",
    children: [
      { label: "Patient Services", href: "/patient-services" },
      { label: "Travel Assistance", href: "/travel-assistance" },
      { label: "Post Treatment Care", href: "/post-treatment-care" },
    ],
  },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export const authNavItems: NavItem[] = [
  { label: "Login", href: "/login" },
  { label: "Partner With Us", href: "/partner" },
];

export const dashboardNavItems: Record<string, NavItem[]> = {
  doctor: [{ label: "Doctor Dashboard", href: "/doctor-dashboard" }],
  hospital: [{ label: "Hospital Dashboard", href: "/hospital/dashboard" }],
  patient: [{ label: "Patient Dashboard", href: "/patient-dashboard" }],
};
