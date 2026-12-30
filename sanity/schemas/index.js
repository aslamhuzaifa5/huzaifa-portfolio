import { defineField, defineType } from "sanity";

const order = defineField({ name: "order", title: "Order (chhota number pehle)", type: "number", initialValue: 1 });
const categories = [
  { title: "Long Form", value: "long-form" },
  { title: "Short-Form", value: "short-form" },
  { title: "Podcast", value: "podcast" },
  { title: "Typography", value: "typography" },
  { title: "Salon & Wedding", value: "salon-wedding" },
];

export const siteSettings = defineType({
  name: "siteSettings", title: "Site Settings (links, CV, photo)", type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp number (92 se shuru, baghair +)", type: "string" }),
    defineField({ name: "instagram", title: "Instagram link", type: "url" }),
    defineField({ name: "linkedin", title: "LinkedIn link", type: "url" }),
    defineField({ name: "youtube", title: "YouTube channel link", type: "url" }),
    defineField({ name: "cvUrl", title: "CV download link", type: "url" }),
    defineField({ name: "portrait", title: "Portrait picture", type: "image", options: { hotspot: true } }),
  ],
});

export const hero = defineType({
  name: "hero", title: "Hero (pehla section)", type: "document",
  fields: [
    defineField({ name: "greeting", title: "Greeting line", type: "string" }),
    defineField({ name: "headline", title: "Bara naam", type: "string" }),
    defineField({ name: "roleLine", title: "Role line", type: "string" }),
    defineField({ name: "subline", title: "Chhoti description", type: "text", rows: 3 }),
  ],
});

export const videoSection = defineType({
  name: "videoSection", title: "Video Section (heading)", type: "document",
  fields: [
    defineField({ name: "category", title: "Category", type: "string", options: { list: categories } }),
    defineField({ name: "title", title: "Section title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
    order,
  ],
  preview: { select: { title: "title", subtitle: "category" } },
});

export const video = defineType({
  name: "video", title: "Video", type: "document",
  fields: [
    defineField({ name: "title", title: "Video title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "category", title: "Category / section", type: "string", options: { list: categories }, validation: (r) => r.required() }),
    defineField({ name: "url", title: "Video link (YouTube / Instagram)", type: "url", validation: (r) => r.required() }),
    defineField({ name: "thumbnail", title: "Thumbnail (optional)", type: "image", options: { hotspot: true } }),
    order,
  ],
  preview: { select: { title: "title", subtitle: "category", media: "thumbnail" } },
});

const simpleList = (name, title) => defineType({
  name, title, type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    order,
  ],
  preview: { select: { title: "title" } },
});

export const service = simpleList("service", "Service");
export const benefit = simpleList("benefit", "Benefit");

export const achievement = defineType({
  name: "achievement", title: "Achievement / Stat", type: "document",
  fields: [
    defineField({ name: "value", title: "Number (masalan 4+)", type: "string" }),
    defineField({ name: "label", title: "Label", type: "string" }),
    order,
  ],
  preview: { select: { title: "value", subtitle: "label" } },
});

export const about = defineType({
  name: "about", title: "About", type: "document",
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "text", title: "About text", type: "text", rows: 6 }),
  ],
});

export const contact = defineType({
  name: "contact", title: "Contact (Let's Work Together)", type: "document",
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
    defineField({ name: "chips", title: "WhatsApp chips (options)", type: "array", of: [{ type: "string" }] }),
  ],
});

export const schemaTypes = [siteSettings, hero, videoSection, video, service, benefit, achievement, about, contact];
