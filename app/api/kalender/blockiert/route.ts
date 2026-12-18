import config from "@payload-config";
import { getPayload } from "payload";
import { isAdmin } from "@/cms/access";
import { getIcloudBlocks } from "@/cms/content";

// Admin week calendar (cms/admin/BookingCalendar): busy times from the public iCloud calendar, admins only.
export async function GET(request: Request) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!isAdmin(user as { roles?: string[] } | null)) return Response.json({ error: "unauthorized" }, { status: 401 });
  return Response.json({ blocks: await getIcloudBlocks() }, { headers: { "Cache-Control": "private, no-store" } });
}
