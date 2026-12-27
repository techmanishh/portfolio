/**
 * Central site configuration for booking links, contact channels, and footer metadata.
 * Update placeholders here once so every section stays in sync.
 */
export const SITE_CONFIG = {
  // Placeholder: replace with your real Calendly booking URL when ready.
  // Defaults to your existing WhatsApp booking link so no button 404s.
  CALENDLY_URL:
    'https://wa.me/919768809635?text=Hi%20Manish%2C%20I%27d%20like%20to%20book%20a%20free%20call.',
  WHATSAPP_URL:
    'https://wa.me/919768809635?text=Hi%20Manish%2C%20I%27d%20like%20to%20chat%20about%20my%20project.',
  EMAIL: 'manishgupta0746@gmail.com',
  LINKEDIN_URL: 'https://www.linkedin.com/in/techmanish',
  GITHUB_URL: 'https://github.com/techmanishh',
  // Placeholder: replace with any endpoint that accepts a JSON POST (e.g. Formspree, Basin, or your own API).
  FORM_ENDPOINT: 'https://YOUR_FORM_ENDPOINT_HERE',
  RESPONSE_TIME: '24 hours',
  STUDIO_NAME: 'Uplift Azency',
} as const;
