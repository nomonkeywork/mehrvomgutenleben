import type { Access, FieldAccess } from "payload";

type U = { roles?: string[] | null } | null | undefined;
export const isAdmin = (user: U) => Boolean(user?.roles?.includes("admin"));

export const anyone: Access = () => true;
export const admins: Access = ({ req }) => isAdmin(req.user as U);
export const adminField: FieldAccess = ({ req }) => isAdmin(req.user as U);
/** Admins see all users, everyone else only themselves. */
export const adminsOrSelf: Access = ({ req }) =>
  isAdmin(req.user as U) ? true : req.user ? { id: { equals: req.user.id } } : false;

/** Not logged in. A link opened in a browser (GET: PDF, PNG, ZIP) goes to the login and back to the link afterwards,
 *  e.g. the sample invoice sent by mail and opened on a phone. Calls from the admin (POST) get JSON. */
export const deny = (req: { method?: string; url?: string }) => {
  if (req.method !== "GET") return Response.json({ error: "Nicht angemeldet" }, { status: 401 });
  const { pathname, search } = new URL(req.url ?? "/", "http://localhost");
  return new Response(null, { status: 303, headers: { Location: `/login?redirect=${encodeURIComponent(pathname + search)}`, "Cache-Control": "no-store" } });
};
