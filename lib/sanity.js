import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { defaults } from "./defaults";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const hasSanity = Boolean(projectId);

export const client = hasSanity
  ? createClient({ projectId, dataset, apiVersion: "2025-01-01", useCdn: true, token: process.env.SANITY_API_READ_TOKEN || undefined })
  : null;

const builder = client ? imageUrlBuilder(client) : null;
export function imgUrl(source, width = 900) {
  if (!source || !builder) return null;
  try { return builder.image(source).width(width).auto("format").url(); } catch { return null; }
}

const QUERY = `{
  "settings": *[_type=="siteSettings"][0]{..., "portraitUrl": portrait.asset->url},
  "hero": *[_type=="hero"][0],
  "sections": *[_type=="videoSection"] | order(order asc),
  "videos": *[_type=="video"] | order(order asc){..., "thumbnailUrl": thumbnail.asset->url},
  "services": *[_type=="service"] | order(order asc),
  "benefits": *[_type=="benefit"] | order(order asc),
  "achievements": *[_type=="achievement"] | order(order asc),
  "about": *[_type=="about"][0],
  "contact": *[_type=="contact"][0]
}`;

export async function getContent() {
  if (!client) return defaults;
  try {
    const data = await client.fetch(QUERY, {}, { next: { revalidate: 60 } });
    const pick = (v, d) => (v && (Array.isArray(v) ? v.length : Object.keys(v).length) ? v : d);
    return {
      settings: { ...defaults.settings, ...(data.settings || {}), portraitUrl: data.settings?.portraitUrl || defaults.settings.portraitUrl },
      hero: { ...defaults.hero, ...(data.hero || {}) },
      sections: pick(data.sections, defaults.sections),
      videos: pick(data.videos, defaults.videos),
      services: pick(data.services, defaults.services),
      benefits: pick(data.benefits, defaults.benefits),
      achievements: pick(data.achievements, defaults.achievements),
      about: { ...defaults.about, ...(data.about || {}) },
      contact: { ...defaults.contact, ...(data.contact || {}) },
      marquee: defaults.marquee, tools: defaults.tools,
    };
  } catch (e) {
    console.error("Sanity fetch failed, using defaults:", e.message);
    return defaults;
  }
}
