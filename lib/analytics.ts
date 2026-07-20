/**
 * Modular Analytics Tracking Layer.
 * Exposes generic functions to track page views and events.
 * Can be easily integrated with Google Analytics, Mixpanel, Amplitude,
 * or Vercel Analytics by updating the core functions below.
 */

export interface TrackingEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
  properties?: Record<string, any>;
}

// Simple browser-safe detection
const isProd = process.env.NODE_ENV === "production";

export const analytics = {
  /**
   * Tracks a pageview event
   * @param url Target relative path (e.g. "/calendar")
   */
  pageview: (url: string) => {
    if (isProd) {
      // Example integration: Google Analytics window.gtag('config', 'ID', { page_path: url })
      console.log(`[Analytics - Pageview]: ${url}`);
    } else {
      console.log(`[Dev Analytics - Pageview]: ${url}`);
    }
  },

  /**
   * Tracks a custom interaction event
   * @param event The event tracking parameters
   */
  event: ({ action, category, label, value, properties }: TrackingEvent) => {
    if (isProd) {
      // Example integration: Google Analytics window.gtag('event', action, { ... })
      console.log(`[Analytics - Event]:`, { action, category, label, value, properties });
    } else {
      console.log(`[Dev Analytics - Event]:`, { action, category, label, value, properties });
    }
  },
};
