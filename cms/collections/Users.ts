import type { CollectionConfig, FieldHook } from "payload";
import { adminField, admins, adminsOrSelf, isAdmin } from "../access";

/** Only admins hand out roles; everyone keeps "user". The seed (context.internal) creates the first admin. */
const protectRoles: FieldHook = ({ req, value, context, operation, originalDoc }) => {
  if (context?.internal || isAdmin(req.user as { roles?: string[] })) return Array.from(new Set([...(value ?? []), "user"]));
  // Anyone else keeps the roles they have. A password reset runs without a logged-in user and must not demote an admin.
  return operation === "update" && Array.isArray(originalDoc?.roles) ? originalDoc.roles : ["user"];
};

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Benutzer", plural: "Benutzer" },
  admin: { useAsTitle: "username", group: "Verwaltung", description: "Wer sich anmelden darf. Hier auch die eigene E-Mail-Adresse für „Passwort vergessen“ eintragen." },
  auth: {
    loginWithUsername: { allowEmailLogin: true, requireEmail: false },
    tokenExpiration: 7200, // 2 h
    removeTokenFromResponses: true, // the login form relies on the httpOnly cookie only
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    cookies: { secure: process.env.NODE_ENV === "production", sameSite: "Lax" },
  },
  access: {
    admin: ({ req }) => isAdmin(req.user as { roles?: string[] }),
    create: admins, // no public sign-up
    read: adminsOrSelf,
    update: adminsOrSelf,
    delete: admins,
  },
  fields: [
    {
      name: "roles",
      label: "Rollen",
      type: "select",
      hasMany: true,
      defaultValue: ["user"],
      saveToJWT: true,
      options: [
        { label: "Admin", value: "admin" },
        { label: "Benutzer", value: "user" },
      ],
      access: { update: adminField },
      hooks: { beforeChange: [protectRoles] },
    },
  ],
};
