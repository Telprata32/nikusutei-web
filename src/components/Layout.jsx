import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const active = ({ isActive }) => (isActive ? "on" : "");

  useEffect(() => {
    setOpen(false);
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <header>
        <div className="wrap">
          <Link className="logo" to="/">
            NIKUSUTEI<small>Japanese Muslim Restaurant</small>
          </Link>
          <button
            id="burger"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
          <nav className={open ? "open" : ""}>
            <Link to="/#story">About Us</Link>
            <NavLink to="/menu" className={active}>
              Menu
            </NavLink>
            <Link to="/#story">Services</Link>
            <Link to="/#specials">Sweet Offers</Link>
            <NavLink to="/reserve" className={active}>
              Reserve
            </NavLink>
            <Link className="order" to="/menu">
              Order
            </Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <footer>
        <div className="wrap">
          <div>
            <div className="logo">NIKUSUTEI</div>Japanese Muslim Restaurant ·
            Teppanyaki &amp; Sushi
          </div>
          <div>
            28 Jalan Telawi 3, Bangsar Baru, 59100 KL
            <br />
            Tue–Sun: 11:30 AM – 10:30 PM
          </div>
          <div>
            +60 3-2284 7190
            <br />
            hello@nikusutei.my
          </div>
          <div>Privacy (PDPA) · Terms · Cancellation &amp; Refund</div>
        </div>
      </footer>
    </>
  );
}
