import type { CollectionConfig } from "payload";
import { admins } from "../access";

/** Voice memos for social posts. Uploaded from the "Social Posts" form, so not in the menu. Vercel Blob in production. */
export const VoiceNotes: CollectionConfig = {
  slug: "voice-notes",
  labels: { singular: "Sprachnotiz", plural: "Sprachnotizen" },
  admin: { group: "Social Media", hidden: true, defaultColumns: ["filename", "createdAt"] },
  access: { read: admins, create: admins, update: admins, delete: admins },
  // m4a from iPhone voice memos, webm/ogg from Android and browsers, mp3/wav from anything else
  upload: { mimeTypes: ["audio/*", "video/mp4"] },
  fields: [],
};
