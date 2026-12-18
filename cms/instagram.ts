import { APIError, type GlobalBeforeChangeHook, type GlobalConfig, type PayloadRequest } from "payload";
import { admins } from "./access";
import { DAY, refreshToken, whoAmI } from "@/lib/social/instagram";

/** A new or changed token is checked against Instagram on save; the account name and expiry are filled in. */
const checkToken: GlobalBeforeChangeHook = async ({ data, originalDoc, context }) => {
  if (context?.igRefresh) return data;
  const token = String(data.token ?? "").trim();
  if (token === (originalDoc?.token ?? "")) return data;
  if (!token) return { ...data, token: "", userId: "", username: "", expiresAt: null, refreshedAt: null };
  try {
    const me = await whoAmI(token);
    const now = Date.now();
    // tokens from the Meta dashboard are long-lived: 60 days
    return { ...data, token, ...me, refreshedAt: new Date(now).toISOString(), expiresAt: new Date(now + 60 * DAY).toISOString() };
  } catch (e) {
    throw new APIError(`Token wurde von Instagram nicht angenommen. ${e instanceof Error ? e.message : ""}`.trim(), 400, null, true);
  }
};

/** Token for publishing, renewed at most once a day so it never runs out while it is used (daily cron + every publish). */
export async function igConnection(req: PayloadRequest): Promise<{ token: string; userId: string; username: string } | null> {
  const g = await req.payload.findGlobal({ slug: "instagram", req, overrideAccess: true });
  if (!g.token || !g.userId) return null;
  const conn = { token: g.token, userId: g.userId, username: g.username ?? "" };
  if (Date.now() - new Date(g.refreshedAt ?? 0).getTime() < DAY) return conn;
  try {
    const r = await refreshToken(g.token);
    await req.payload.updateGlobal({
      slug: "instagram",
      data: { token: r.token, expiresAt: r.expiresAt, refreshedAt: new Date().toISOString() },
      req,
      overrideAccess: true,
      context: { igRefresh: true },
    });
    return { ...conn, token: r.token };
  } catch (e) {
    req.payload.logger.warn(e, "instagram token refresh failed");
    return conn; // still valid until expiresAt
  }
}

export const Instagram: GlobalConfig = {
  slug: "instagram",
  label: "Instagram-Verbindung",
  admin: {
    group: "Social Media",
    description:
      "Einmal einrichten, dann lassen sich Social Posts mit einem Klick auf Instagram veröffentlichen. Die Schritte stehen in der Anleitung unter Social Posts („Instagram verbinden“). Der Token wird täglich automatisch verlängert.",
  },
  access: { read: admins, update: admins },
  endpoints: [
    {
      // Vercel cron (vercel.json): keeps the token alive even when nothing is posted for weeks; refreshes at most once a day
      path: "/refresh",
      method: "get",
      handler: async (req) => Response.json({ connected: Boolean(await igConnection(req)) }),
    },
  ],
  hooks: { beforeChange: [checkToken] },
  fields: [
    {
      name: "token",
      label: "Zugangstoken",
      type: "text",
      admin: { description: "Aus dem Meta-Entwicklerportal: App → Instagram → API-Einrichtung mit Instagram-Login → „Token generieren“. Leeren und speichern trennt die Verbindung." },
    },
    { name: "username", label: "Verbundenes Konto", type: "text", admin: { readOnly: true, condition: (d) => Boolean(d?.username) } },
    { name: "expiresAt", label: "Token gültig bis", type: "date", admin: { readOnly: true, condition: (d) => Boolean(d?.expiresAt), date: { displayFormat: "dd.MM.yyyy" } } },
    { name: "userId", type: "text", admin: { hidden: true } },
    { name: "refreshedAt", type: "date", admin: { hidden: true } },
  ],
};
