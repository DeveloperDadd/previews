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
    name: "Apple Electrical",
    tagline: "Lighting the Way to Better Service",
    owner: "Jeremiah Apple",
    founded: "2014",
    license: "Lic. #0000000",
    industry: "Electrical",
  },

  contact: {
    phone: "(270)234-4004",
    email: "appleelectricalllc@gmail.com",
    street: "",
    city: "Campbellsville",
    state: "KY",
    zip: "",
    hours: "Open 24/7",
    // Paste the Google Maps embed URL (Share > Embed a map > the src="" value)
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6464844.482980182!2d-91.05509686676407!3d37.70412817121183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8296a9ca224b8f9f%3A0xa0103070ddfd323e!2sApple%20Electrical%20LLC!5e0!3m2!1sen!2sus!4v1797348596259!5m2!1sen!2sus",
    // Where the contact form posts (e.g. a Formspree URL). Leave blank to fall back to email.
    formAction: "",
  },

  social: {
    facebook: "https://www.facebook.com/p/Apple-Electrical-LLC-61566502881004/",
    instagram: "",
    google: "https://maps.app.goo.gl/9ksSTDwC7NVLqNdA7", // Google Business Profile / reviews link
    yelp: "https://m.yelp.com/biz/apple-electrical-campbellsville",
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
    { name: "Residential Services", description: "Install recess lighting, LED under-cabinet lights, Clean finished outlets & switches" },
    { name: "Commercial Services", description: "New Light Fixtures, Generator Installation, Wiring Services" },
    { name: "Service Three", description: "Short description of service three." },
  ],

  areas: ["Town One", "Town Two", "Town Three", "Town Four"],

  seo: {
    // Used in <title> and <meta name="description"> on each page.
    description: "Business Name provides trusted service in Your City and surrounding areas.",
  },
};
