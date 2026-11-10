/**
 * Event names follow the lp_* taxonomy from the tracking blueprint.
 * Sends to PostHog when the snippet is on the page, else to dataLayer (GTM).
 */
type Props = Record<string, string | number | boolean | undefined>;

export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    posthog?: { capture: (e: string, p: Props) => void };
    dataLayer?: Record<string, unknown>[];
  };
  if (w.posthog?.capture) w.posthog.capture(event, props);
  else (w.dataLayer ??= []).push({ event, ...props });
  if (process.env.NODE_ENV !== "production") console.debug("[lp]", event, props);
}
