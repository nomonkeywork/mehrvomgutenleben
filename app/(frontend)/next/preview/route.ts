import config from "@payload-config";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import { safePath } from "@/cms/preview";

// Turns on Next.js draft mode (unsaved drafts visible) for logged-in editors only.
export async function GET(request: Request) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response("Bitte im Admin anmelden, um die Vorschau zu sehen.", { status: 403 });
  (await draftMode()).enable();
  redirect(safePath(new URL(request.url).searchParams.get("path")));
}
