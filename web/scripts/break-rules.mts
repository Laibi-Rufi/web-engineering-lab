import { and, eq } from "drizzle-orm";
import { db, client } from "../db/client";
import { bookings, slots } from "../db/schema";

async function attempt(label: string, action: () => Promise<unknown>, expected?: string) {
  try {
    await action();
    console.log(`${label}: saved`);
    if (expected) throw new Error(`Expected rejection: ${expected}`);
  } catch (e) {
    const cause = (e as { cause?: Error & { constraint?: string } }).cause ?? e as Error & { constraint?: string };
    if (!expected || cause.constraint !== expected) throw e;
    console.log(`${label}: REJECTED - ${cause.message}`);
  }
}

try {
  const [friday] = await db.select().from(slots).where(eq(slots.day, "Friday"));
  if (!friday) throw new Error("Run the seed script first.");
  await attempt("1. Booking for slot 999", () => db.insert(bookings).values({ slotId: 999, student: "Ali" }), "bookings_slot_id_slots_id_fk");
  const [existing] = await db.select().from(bookings).where(and(eq(bookings.slotId, friday.id), eq(bookings.student, "Ali")));
  if (existing) console.log("2. Ali books Friday: already saved");
  else await attempt("2. Ali books Friday", () => db.insert(bookings).values({ slotId: friday.id, student: "Ali" }));
  await attempt("3. Ali books Friday again", () => db.insert(bookings).values({ slotId: friday.id, student: "Ali" }), "one_booking_per_student");
  await attempt("4. A slot with capacity 0", () => db.insert(slots).values({ day: "Saturday", start: "09:00", end: "10:00", room: "Room 1", capacity: 0 }), "capacity_positive");
} finally { await client.close(); }