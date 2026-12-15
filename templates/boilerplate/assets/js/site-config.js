/*
 * SITE CONFIG: fill this in from the client's brand survey.
 *
 * Anywhere in the HTML (text or attributes like href, src, alt, content),
 * write a token such as {{business.name}} or {{contact.phone}} and site.js
 * replaces it with the value below when the page loads.
 *
 * Special tokens (built for you, no need to fill in):
 *   {{contact.phoneHref}}  -> tel:+15555550123  (use in <a href="">)
 *   {{contact.emailHref}}  -> mailto:hello@...
 *   {{year}}               -> current year (for the footer copyright)
 */
window.SITE_CONFIG = {
  business: {
    name: "Business Name",
    tagline: "Short tagline goes here",
    owner: "Owner Name",
    founded: "2010",
    license: "Lic. #0000000",
    industry: "Plumbing",
  },

  contact: {
    phone: "(555) 555-0123",
    email: "hello@example.com",
    street: "123 Main Street",
    city: "Your City",
    state: "ST",
    zip: "00000",
    hours: "Mon–Fri 8am–5pm",
    // Paste the Google Maps embed URL (Share > Embed a map > the src="" value)
    mapEmbed: "",
    // Where the contact form posts (e.g. a Formspree URL). Leave blank to fall back to email.
    formAction: "",
  },

  social: {
    facebook: "",
    instagram: "",
    google: "", // Google Business Profile / reviews link
    yelp: "",
  },

  // CodeStitch variable names, so pasted stitches pick these up automatically.
  colors: {
    primary: "#1a5fb4",
    primaryLight: "#3584e4",
    secondary: "#f6d32d",
    secondaryLight: "#f9e27a",
    headerColor: "#1a1a1a",
    bodyTextColor: "#4e4b66",
    bodyTextColorWhite: "#fafbfc",
  },

  fonts: {
    // Any Google Fonts family names. Leave googleFontsUrl blank to build it automatically.
    heading: "Roboto",
    body: "Roboto",
    googleFontsUrl: "",
  },

  // Used on services.html / service-area.html via {{services.0.name}}, {{areas.0}} etc.
  services: [
    { name: "Service One", description: "Short description of service one." },
    { name: "Service Two", description: "Short description of service two." },
    { name: "Service Three", description: "Short description of service three." },
  ],

  areas: ["Town One", "Town Two", "Town Three", "Town Four"],

  seo: {
    // Used in <title> and <meta name="description"> on each page.
    description: "Business Name provides trusted service in Your City and surrounding areas.",
  },
};
