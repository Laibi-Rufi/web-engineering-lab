import { getSlots } from "../../lib/slots";

export const dynamic = "force-dynamic";

export default async function OfficeHours() {
  const slots = await getSlots();
  return <main>
    <p className="eyebrow">Web Engineering · Lab 09</p>
    <h1>Office Hours</h1>
    <p>Weekly availability, updated from the database on each visit.</p>
    <div className="table-wrap"><table>
      <caption>Weekly office hours</caption>
      <thead><tr><th scope="col">Day</th><th scope="col">Time</th><th scope="col">Room</th><th scope="col">Seats left</th></tr></thead>
      <tbody>{slots.map((slot) => <tr key={slot.id}>
        <th scope="row">{slot.day}</th>
        <td>{slot.start}–{slot.end}</td><td>{slot.room}</td>
        <td>{slot.capacity - slot.bookings.length} of {slot.capacity}</td>
      </tr>)}</tbody>
    </table></div>
  </main>;
}