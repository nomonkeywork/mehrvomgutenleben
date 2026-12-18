import type { Payload } from "payload";

/** Creates the admin from USER_ADMIN / PW_ADMIN on startup if that user does not exist yet. */
export async function seedAdmin(payload: Payload) {
  const username = process.env.USER_ADMIN;
  const password = process.env.PW_ADMIN;
  if (!username || !password) return payload.logger.warn("USER_ADMIN / PW_ADMIN not set: no admin user created");
  try {
    const { totalDocs } = await payload.count({ collection: "users", where: { username: { equals: username } } });
    if (totalDocs) return;
    await payload.create({ collection: "users", data: { username, password, roles: ["admin"] }, context: { internal: true } });
    payload.logger.info(`Admin user "${username}" created`);
  } catch (err) {
    // e.g. before the first migration has created the tables
    payload.logger.error({ err, msg: "Admin seed failed" });
  }
}
