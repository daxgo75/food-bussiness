import { business, seo } from "@/data/site";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  image: seo.ogImage,
  description:
    "PAWONQU menyediakan nasi kuning, nasi uduk, paket box acara, dan catering nasi kuning serta catering nasi uduk dengan cita rasa autentik Indonesia.",
  url: business.websiteUrl,
  telephone: `+${business.phoneRaw}`,
  priceRange: "Rp",
  servesCuisine: "Indonesian",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressCountry: business.address.country,
  },
  areaServed: `${business.address.city} dan sekitarnya`,
  sameAs: [business.instagram.url],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "06:00",
      closes: "20:00",
    },
  ],
};
