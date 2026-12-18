import { draftMode } from "next/headers";
import LivePreviewListener from "./LivePreviewListener";

/** Banner + live refresh, only in draft mode (logged-in editors via /next/preview). Render inside <Suspense>. */
export default async function DraftTools() {
  if (!(await draftMode()).isEnabled) return null;
  return (
    <>
      <LivePreviewListener />
      <div role="status" className="fixed inset-x-0 bottom-0 z-[60] flex items-center justify-center gap-4 bg-neutral px-4 py-2 text-sm text-neutral-content">
        <span>Vorschau: Entwürfe sind sichtbar.</span>
        {/* plain link: the route handler must run, not a client-side navigation */}
        <a href="/next/exit-preview" className="link font-semibold">Vorschau beenden</a>
      </div>
    </>
  );
}
