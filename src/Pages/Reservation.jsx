import { useState } from "react";
import { figmaImage } from "../data/dishes";

const slots = [
  "12:00 PM",
  "1:30 PM",
  "6:00 PM",
  "7:30 PM",
  "8:30 PM",
  "9:15 PM",
];
const full = "7:30 PM"; // sample data until the back end supplies availability

export default function Reservation() {
  const [slot, setSlot] = useState("");
  const [message, setMessage] = useState("");
  const now = new Date();
  const today = new Date(now - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

  function submit(event) {
    event.preventDefault();
    const { date, guests } = Object.fromEntries(new FormData(event.target));
    if (new Date(`${date}T00:00`).getDay() === 1)
      return setMessage("We are closed on Mondays. Choose another date.");
    if (!slot) return setMessage("Choose a time slot.");
    setMessage(
      "Demo only: nothing was sent or saved. " +
        (Number(guests) >= 8
          ? "A live booking for 8+ guests would stay pending until the RM 100 deposit is paid."
          : `A live system would confirm ${guests} guests at ${slot}.`),
    );
  }

  return (
    <main className="res">
      <div className="wrap two">
        <div className="box">
          <h2>Make a reservation</h2>
          <p className="muted">
            Select your preferred date, time slot and party size. Instant
            confirmation for 1–7 guests.
          </p>
          <form onSubmit={submit}>
            <label>
              Date
              <input type="date" name="date" min={today} required />
            </label>
            <label>
              Guests
              <select name="guests" defaultValue="4">
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} {i ? "Guests" : "Guest"}
                  </option>
                ))}
              </select>
            </label>
            <div className="full">
              <small>
                <b>Available time slots</b>
              </small>
              <div className="slots">
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={s === full}
                    aria-pressed={s === slot}
                    className={s === slot ? "on" : ""}
                    onClick={() => setSlot(s)}
                  >
                    {s}
                    {s === full && " (Full)"}
                  </button>
                ))}
              </div>
            </div>
            <label>
              Full name
              <input name="name" required placeholder="e.g. Aiman Hakim" />
            </label>
            <label>
              Mobile number (WhatsApp / SMS)
              <input
                name="phone"
                type="tel"
                required
                placeholder="+60 12-345 6789"
              />
            </label>
            <label className="full">
              Email address
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </label>
            <label className="full">
              Special requests (optional)
              <textarea
                name="notes"
                rows={3}
                placeholder="Teppanyaki counter seating, baby chair, or allergy notes..."
              />
            </label>
            <div className="full">
              <button className="btn">Confirm reservation</button>
              <p role="status">{message}</p>
            </div>
          </form>
        </div>
        <aside>
          <div className="box" style={{ padding: 0, overflow: "hidden" }}>
            <img
              src={figmaImage("dining")}
              alt="Dining room"
              style={{ aspectRatio: "16 / 9" }}
            />
            <div style={{ padding: 24 }}>
              <h2 style={{ fontSize: 24 }}>Bangsar Baru outlet</h2>
              <p className="muted">
                No. 28, Jalan Telawi 3, Bangsar Baru, 59100 Kuala Lumpur
              </p>
              <small>
                Tue–Sun: 11:30 AM – 10:30 PM · Closed Mondays
                <br />
                Phone: +60 3-2284 7190
              </small>
            </div>
          </div>
          <div className="box" style={{ marginTop: 24 }}>
            <h3>Cancellation &amp; Deposit Policy</h3>
            <div className="muted">
              <p>• Tables are held for 15 minutes past the reserved time.</p>
              <p>
                • Parties of 8+ guests require a RM 100.00 deposit via FPX or
                card.
              </p>
              <p>
                • Free cancellation or rescheduling up to 24 hours prior via
                your confirmation link.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
