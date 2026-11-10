import type { Group, LandingPage } from "./types";
import type { ConnectorPage } from "./pages/your-ai";
import { yourAi } from "./pages/your-ai";

import { page as pipedrive } from "./pages/crm/pipedrive";
import { page as monday } from "./pages/crm/monday";
import { page as n8n } from "./pages/automation/n8n";
import { page as make } from "./pages/automation/make";
import { page as zapier } from "./pages/automation/zapier";
import { page as ai } from "./pages/ai";
import { page as realEstate } from "./pages/ai/real-estate";
import { page as realEstateViewings } from "./pages/ai/real-estate/viewings";
import { page as realEstateFollowUp } from "./pages/ai/real-estate/lead-follow-up";
import { page as clinics } from "./pages/ai/clinics";
import { page as clinicsAppointments } from "./pages/ai/clinics/appointments";
import { page as clinicsReminders } from "./pages/ai/clinics/reminders";
import { page as carDealers } from "./pages/ai/car-dealers";
import { page as carDealersTestDrives } from "./pages/ai/car-dealers/test-drives";

/**
 * Every published page. To add one: create the file under pages/ at the
 * same path as its URL, then add it here.
 */
export const PAGES: LandingPage[] = [
  pipedrive,
  monday,
  n8n,
  make,
  zapier,
  ai,
  realEstate,
  realEstateViewings,
  realEstateFollowUp,
  clinics,
  clinicsAppointments,
  clinicsReminders,
  carDealers,
  carDealersTestDrives,
];

/**
 * Connector-family pages (the /your-ai page model). Home look is D; each one
 * also renders at /a/…, /b/…, /c/… and /d/… for comparing. To add one:
 * create its file under pages/, then add it here.
 */
export const CONNECTOR_PAGES: ConnectorPage[] = [yourAi];

export function connectorByPath(path: string): ConnectorPage | undefined {
  const clean = path.replace(/\/+$/, "") || "/";
  return CONNECTOR_PAGES.find((p) => p.path === clean);
}

export function pageByPath(path: string): LandingPage | undefined {
  const clean = path.replace(/\/+$/, "") || "/";
  return PAGES.find((p) => p.path === clean);
}

export const GROUPS: { id: Group; title: string; text: string }[] = [
  { id: "crm", title: "CRM", text: "You sell in a CRM. WhatsApp moves in." },
  { id: "automation", title: "Automation", text: "You build flows. WhatsApp becomes a step." },
  { id: "ai", title: "AI assistant", text: "You run a business. AI answers WhatsApp for you. Industry, then use case." },
];
