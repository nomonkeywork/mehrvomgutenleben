import type { Access, FieldAccess } from "payload";

type U = { roles?: string[] | null } | null | undefined;
export const isAdmin = (user: U) => Boolean(user?.roles?.includes("admin"));

export const anyone: Access = () => true;
export const admins: Access = ({ req }) => isAdmin(req.user as U);
export const adminField: FieldAccess = ({ req }) => isAdmin(req.user as U);
/** Admins see all users, everyone else only themselves. */
export const adminsOrSelf: Access = ({ req }) =>
  isAdmin(req.user as U) ? true : req.user ? { id: { equals: req.user.id } } : false;
