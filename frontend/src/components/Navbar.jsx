import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const navItems = [
  { to: "/customer", label: "Customer" },
  { to: "/artisan", label: "Artisan" },
  { to: "/bookings", label: "Bookings" },
  { to: "/profile", label: "Profile" }
];

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="app-nav">
        <NavLink className="brand-lockup" to={user?.role === "artisan" ? "/artisan" : "/customer"}>
          <span className="brand-mark">W</span>
          <span>Worksy</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <span className="nav-user">{user?.name || "Worksy user"}</span>
          <button className="ghost-button" type="button" onClick={handleLogout}>
            Sign out
          </button>
        </div>

        <button
          className="menu-button"
          type="button"
          aria-expanded={isOpen}
          aria-label="Open navigation menu"
          onClick={() => setIsOpen(true)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={isOpen ? "drawer-backdrop open" : "drawer-backdrop"} onClick={closeMenu} />
      <aside className={isOpen ? "mobile-drawer open" : "mobile-drawer"} aria-hidden={!isOpen}>
        <div className="drawer-header">
          <span className="brand-lockup">
            <span className="brand-mark">W</span>
            <span>Worksy</span>
          </span>
          <button className="drawer-close" type="button" aria-label="Close navigation menu" onClick={closeMenu}>
            x
          </button>
        </div>
        <nav className="drawer-links" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={closeMenu}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="primary-button drawer-signout" type="button" onClick={handleLogout}>
          Sign out
        </button>
      </aside>
    </>
  );
};

export default Navbar;
