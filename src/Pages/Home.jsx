import { Link } from "react-router-dom";
import DishCard from "../components/DishCard";
import { dishes, figmaImage } from "../data/dishes";
import hero from "../images/sushiimg.jpg";

export default function Home() {
  return (
    <main>
      <div
        className="hero"
        style={{
          backgroundImage: `linear-gradient(#0009, #0009), url(${hero})`,
        }}
      >
        <div>
          <p>
            <b>Welcome To Nikusutei</b>
          </p>
          <h1>Japanese Muslim Teppanyaki and Sushi</h1>
          <p>
            Crafted fresh on the iron teppan and sushi counter in Bangsar Baru,
            Kuala Lumpur.
            <br />
            100% Muslim-owned.
          </p>
          <Link className="btn" to="/reserve">
            Make a reservation
          </Link>{" "}
          <Link className="btn light" to="/menu">
            Order online
          </Link>
        </div>
      </div>
      <section className="pad wrap center" id="specials">
        <h2>Explore our latest specials</h2>
        <p className="muted">
          Seasonal favourites prepared fresh daily by our teppanyaki and sushi
          chefs.
        </p>
        <div className="grid">
          {dishes.slice(1, 5).map((d) => (
            <DishCard key={d.name} dish={d} detailed />
          ))}
        </div>
        <Link className="btn line" to="/menu">
          Browse full menu →
        </Link>
      </section>
      <section
        className="pad"
        id="story"
        style={{ background: "var(--blush)" }}
      >
        <div className="wrap two">
          <img
            src={figmaImage("dining")}
            alt="Teppanyaki counter dining room"
            style={{ borderRadius: 12, aspectRatio: "8 / 5" }}
          />
          <div>
            <h2>Crafted for everyone at the table</h2>
            <p className="muted">
              Nikusutei is a Japanese Muslim-owned restaurant founded to bring
              authentic teppanyaki theatre and hand-pressed sushi to Kuala
              Lumpur. Every broth, tare glaze, and cut of beef or seafood is
              prepared in-house with Muslim-friendly ingredients and zero
              alcohol.
            </p>
            <div className="two" style={{ gap: 16 }}>
              <div className="box">
                <h3>Live Teppanyaki Counter</h3>
                <small>
                  Watch our chefs sear tenderloin and seafood to order.
                </small>
              </div>
              <div className="box">
                <h3>Private Dining &amp; Events</h3>
                <small>
                  Group bookings for 8+ guests with custom set menus.
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pad wrap two">
        <div>
          <h2>Visit us in Bangsar Baru</h2>
          <p className="muted">
            No. 28, Jalan Telawi 3, Bangsar Baru, 59100 Kuala Lumpur, Malaysia
          </p>
          <p>
            Tuesday – Sunday: 11:30 AM – 10:30 PM
            <br />
            <small>Closed on Mondays</small>
          </p>
          <p>
            +60 3-2284 7190
            <br />
            <small>WhatsApp: +60 12-384 7190</small>
          </p>
        </div>
        <div className="box" style={{ background: "var(--tint)" }}>
          <h3>Ready for Dinner Tonight?</h3>
          <p className="muted">
            Reserve your teppanyaki counter seat or family table in under a
            minute.
          </p>
          <Link className="btn" to="/reserve">
            Make a reservation
          </Link>
        </div>
      </section>
    </main>
  );
}
