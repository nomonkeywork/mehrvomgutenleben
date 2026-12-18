import type { CollectionConfig } from "payload";
import sharp from "sharp";
import { admins, anyone } from "../access";
import { revalidateContent } from "../revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Bild", plural: "Mediathek" },
  // Not in the menu: photos are chosen and uploaded from the "Bilder" page, which would otherwise look like a duplicate.
  admin: { group: "Allgemein", hidden: true, description: "Alle hochgeladenen Fotos.", defaultColumns: ["filename", "alt"] },
  access: { read: anyone, create: admins, update: admins, delete: admins },
  upload: { mimeTypes: ["image/*"] },
  hooks: {
    // next/image's placeholder="blur" needs a tiny preview for uploaded photos
    beforeChange: [
      async ({ data, req }) => {
        if (req.file?.data) {
          const tiny = await sharp(req.file.data).resize(12).webp({ quality: 40 }).toBuffer();
          data.blurDataURL = `data:image/webp;base64,${tiny.toString("base64")}`;
        }
        return data;
      },
    ],
    afterChange: [revalidateContent],
    afterDelete: [revalidateContent],
  },
  fields: [
    { name: "alt", label: "Alternativtext", type: "text" },
    { name: "blurDataURL", type: "text", admin: { hidden: true, disableListColumn: true, disableListFilter: true } },
  ],
};
