import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import config from "@payload-config";
import { getPayload } from "payload";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import ManageBooking from "@/components/booking/ManageBooking";
import { getBookingSchedule, getContent } from "@/cms/content";
import { bookingIdFrom } from "@/lib/email/bookingToken";
import { berlinDate } from "@/lib/schedule";

// Linked from every booking e-mail: the person sees their booking and can move or cancel it, without an account.
export const metadata: Metadata = { title: "Dein Termin", robots: { index: false, follow: false } };
// rendered per request (the booking behind the link); no static shell worth prerendering (the navbar reads the path)
export const instant = false;

export default function TerminPage({ params }: { params: Promise<{ token: string }> }) {
  return (
    <main>
      <PageHeader eyebrow="DEIN TERMIN" title="Termin ändern oder absagen" lede="Hier siehst du deine Anfrage und kannst sie ändern oder absagen." />
      <Section>
        <Suspense fallback={<p className="text-base-content/60">Termin wird geladen …</p>}>
          <Booking params={params} />
        </Suspense>
      </Section>
    </main>
  );
}

async function Booking({ params }: { params: Promise<{ token: string }> }) {
  await connection();
  const id = bookingIdFrom((await params).token);
  if (!id || !process.env.DATABASE_URL) notFound();
  const b = await (await getPayload({ config })).findByID({ collection: "bookings", id, depth: 0, disableErrors: true });
  if (!b) notFound();
  const [{ booking: copy }, { phone, email }, { hours, blocks }] = await Promise.all([getContent("termin-buchen"), getContent("website"), getBookingSchedule()]);
  const now = new Date();
  const nowSlot = `${berlinDate(now)}T${now.toLocaleTimeString("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit", hour12: false })}`;
  return (
    <ManageBooking
      token={(await params).token}
      booking={{ service: b.service ?? "", slot: b.slot ?? "", status: b.status, past: Boolean(b.slot && b.slot <= nowSlot) }}
      copy={copy}
      hours={hours}
      blocks={blocks.filter((x) => !(x.slot === b.slot && x.minutes === (b.minutes || 60)))}
      phoneLink={phone}
      emailLink={email}
    />
  );
}
