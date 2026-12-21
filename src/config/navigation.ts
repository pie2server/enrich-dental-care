import { clinic } from "./clinic";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Treatments", href: "/treatments" },
  { label: "Gallery", href: "/gallery" },
  // Joins the menu once there are genuine reviews to read.
  ...(clinic.testimonials.length ? [{ label: "Reviews", href: "/reviews" }] : []),
  { label: "Contact", href: "/contact" },
];

export const isCurrent = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
