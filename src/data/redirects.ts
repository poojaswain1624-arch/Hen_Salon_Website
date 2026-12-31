export interface LegacyRedirect {
  source: string;
  destination: string;
  permanent: boolean;
}

/**
 * Legacy WordPress / hensalon.in URL redirects to the new App Router paths.
 * Update or append exact WordPress slugs once confirmed by the HEN team.
 */
export const legacyRedirects: LegacyRedirect[] = [
  { source: "/about-us", destination: "/about", permanent: true },
  { source: "/about-hen", destination: "/about", permanent: true },
  { source: "/our-services", destination: "/services", permanent: true },
  { source: "/service", destination: "/services", permanent: true },
  { source: "/hair", destination: "/services/hair", permanent: true },
  { source: "/hair-services", destination: "/services/hair", permanent: true },
  { source: "/hair-extensions", destination: "/services/hair", permanent: true },
  { source: "/nails", destination: "/services/nails", permanent: true },
  { source: "/nail-extensions", destination: "/services/nails", permanent: true },
  { source: "/nail-art", destination: "/services/nails", permanent: true },
  { source: "/eyelashes", destination: "/services/eyelashes", permanent: true },
  { source: "/eyelash-extensions", destination: "/services/eyelashes", permanent: true },
  { source: "/lash-extensions", destination: "/services/eyelashes", permanent: true },
  { source: "/permanent-makeup", destination: "/services/permanent-makeup", permanent: true },
  { source: "/pmu", destination: "/services/permanent-makeup", permanent: true },
  { source: "/korean-color-analysis", destination: "/services/korean-colour-analysis", permanent: true },
  { source: "/korean-colour-analysis", destination: "/services/korean-colour-analysis", permanent: true },
  { source: "/colour-analysis", destination: "/services/korean-colour-analysis", permanent: true },
  { source: "/color-analysis", destination: "/services/korean-colour-analysis", permanent: true },
  { source: "/package", destination: "/packages", permanent: true },
  { source: "/membership", destination: "/packages", permanent: true },
  { source: "/book-now", destination: "/book", permanent: true },
  { source: "/book-appointment", destination: "/book", permanent: true },
  { source: "/appointment", destination: "/book", permanent: true },
  { source: "/contact-us", destination: "/contact", permanent: true },
  { source: "/privacy", destination: "/privacy-policy", permanent: true },
  { source: "/terms-and-conditions", destination: "/terms", permanent: true },
  { source: "/terms-of-service", destination: "/terms", permanent: true },
];
