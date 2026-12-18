import { APIError, type CollectionBeforeChangeHook, type CollectionConfig } from "payload";
import { formatSlot } from "@/lib/schedule";
import { admins } from "../access";
import { revalidateContent } from "../revalidate";

const SLOT_RE = /^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/;
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

type Booking = { id?: number | string; status?: string; slot?: string | null; minutes?: number | null; service?: string | null; name?: string | null };

/** List title, and: a confirmed appointment must not overlap another confirmed one. */
const beforeChange: CollectionBeforeChangeHook = async ({ data, originalDoc, req }) => {
  const b = { ...(originalDoc as Booking), ...(data as Booking) };
  data.title = [b.slot ? formatSlot(b.slot) : "ohne Termin", b.service, b.name].filter(Boolean).join(" · ");
  if (b.status !== "bestaetigt" || !b.slot) return data;
  const [date, time] = b.slot.split("T");
  const start = toMin(time);
  const end = start + (b.minutes || 60);
  const { docs } = await req.payload.find({
    collection: "bookings",
    where: { and: [{ status: { equals: "bestaetigt" } }, { slot: { like: `${date}T` } }, ...(originalDoc?.id ? [{ id: { not_equals: originalDoc.id } }] : [])] },
    depth: 0,
    limit: 50,
    req,
  });
  const clash = (docs as Booking[]).find((o) => o.slot && toMin(o.slot.slice(11)) < end && toMin(o.slot.slice(11)) + (o.minutes || 60) > start);
  if (clash) throw new APIError(`Überschneidet sich mit dem bestätigten Termin ${clash.slot ? formatSlot(clash.slot) : ""} (${clash.name}). Bitte zuerst diesen verschieben oder absagen.`, 409, null, true);
  return data;
};

/** Requests from the booking form (app/api/booking). Only confirmed ones block time on the website. */
export const Bookings: CollectionConfig = {
  slug: "bookings",
  labels: { singular: "Terminanfrage", plural: "Terminanfragen" },
  defaultSort: "-createdAt",
  admin: {
    group: "Termine",
    useAsTitle: "title",
    defaultColumns: ["title", "status", "email", "createdAt"],
    listSearchableFields: ["name", "email", "title"],
    description: "Anfragen aus dem Buchungsformular. Erst „Bestätigt“ blockiert die Zeit auf der Website.",
    components: { beforeList: ["/cms/admin/BookingCalendar#BookingCalendar"] },
  },
  // Personal data: admins only. The website creates requests server-side (overrideAccess), never through this API.
  access: { read: admins, create: admins, update: admins, delete: admins },
  hooks: { beforeChange: [beforeChange], afterChange: [revalidateContent], afterDelete: [revalidateContent] },
  fields: [
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: "angefragt",
      options: [
        { label: "Angefragt", value: "angefragt" },
        { label: "Bestätigt", value: "bestaetigt" },
        { label: "Abgelehnt", value: "abgelehnt" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "slot",
      label: "Termin",
      type: "text",
      validate: (v: unknown) => (!v || SLOT_RE.test(String(v)) ? true : "Bitte als JJJJ-MM-TTTHH:MM eingeben, z. B. 2026-12-21T09:00"),
      admin: { description: "Datum und Uhrzeit (z. B. 2026-12-21T09:00); leer bei Kursen, die frei vereinbart werden." },
    },
    { name: "minutes", label: "Dauer (Min.)", type: "number", defaultValue: 60, min: 10, max: 600, admin: { description: "So lange ist die Zeit nach Bestätigung blockiert." } },
    { name: "service", label: "Leistung", type: "text" },
    { name: "name", label: "Name", type: "text", required: true },
    { name: "email", label: "E-Mail", type: "email" },
    { name: "phone", label: "Telefon", type: "text" },
    { name: "title", label: "Anfrage", type: "text", admin: { hidden: true } },
  ],
};
