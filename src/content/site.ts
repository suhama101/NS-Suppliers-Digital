type BusinessPhone = { number: string; href: `tel:+${string}` };

type BusinessContact = {
  officeAddress: readonly string[];
  officeMapsUrl: `https://${string}`;
  officeDirectionsUrl: `https://${string}`;
  officeMapEmbedUrl: `https://${string}`;
  phones: readonly [BusinessPhone, ...BusinessPhone[]];
  email: string;
};

const officeAddress = [
  "Office No. 29, 2nd Floor, Al-Behbood Plaza,",
  "Aslam Market,",
  "Near NADRA Office,",
  "Wah Cantt, Pakistan.",
] as const;
const officeMapQuery = encodeURIComponent(officeAddress.join(" "));
// Google Maps identifies the plaza. The office is a unit inside the building.
const plazaPlaceId = "ChIJVVWVw_Cm3zgRYYE9PdrKR2s";

export const businessContact: BusinessContact = {
  officeAddress,
  officeMapsUrl: `https://www.google.com/maps/search/?api=1&query=${officeMapQuery}&query_place_id=${plazaPlaceId}`,
  officeDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${officeMapQuery}&destination_place_id=${plazaPlaceId}`,
  officeMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3316.9319927847564!2d72.7707618!3d33.7624232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfa6f0c3955555%3A0x6b47cada3d3d8161!2sAl%20Behbood%20Plaza!5e0!3m2!1sen!2s!4v1795295646123!5m2!1sen!2s",
  phones: [
    { number: "0346-2039874", href: "tel:+923462039874" },
    { number: "0348-1144409", href: "tel:+923481144409" },
  ],
  email: "noshirwan900@gmail.com",
};

export type SocialPlatformId = "instagram" | "facebook" | "linkedin" | "youtube";
export type SocialPlatform = { id: SocialPlatformId; name: string; officialUrl: `https://${string}` };

export const socialPlatforms: readonly SocialPlatform[] = [
  { id: "instagram", name: "Instagram", officialUrl: "https://www.instagram.com/noshirwan.sons/" },
  { id: "facebook", name: "Facebook", officialUrl: "https://www.facebook.com/noshirwantraders/" },
  { id: "linkedin", name: "LinkedIn", officialUrl: "https://www.linkedin.com/in/noshirwan-traders/" },
  { id: "youtube", name: "YouTube", officialUrl: "https://www.youtube.com/@NoshirwanTraders" },
];

export const emailHref = `mailto:${businessContact.email}`;
export const enquiryEmailHref = `${emailHref}?subject=${encodeURIComponent("Business Enquiry - Noshirwan & Sons")}`;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
] as const;
