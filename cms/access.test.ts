import { test } from "node:test";
import assert from "node:assert/strict";
import { deny } from "./access.ts";

test("deny sends browser links to the login and back, admin calls get JSON", async () => {
  const link = deny({ method: "GET", url: "https://x.app/api/globals/invoice-settings/beispiel.pdf?v=1" });
  assert.equal(link.status, 303);
  assert.equal(link.headers.get("Location"), "/login?redirect=%2Fapi%2Fglobals%2Finvoice-settings%2Fbeispiel.pdf%3Fv%3D1");
  const call = deny({ method: "POST", url: "https://x.app/api/invoices/1/send" });
  assert.equal(call.status, 401);
  assert.deepEqual(await call.json(), { error: "Nicht angemeldet" });
});
