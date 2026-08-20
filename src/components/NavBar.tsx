import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "./common/Button";

export default function NavBar({
  auth,
  setAuth,
}: {
  auth: boolean;
  setAuth: (auth: boolean) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", to: "/" },
    { label: "국내도서", to: "/domestic" },
    { label: "해외도서", to: "/overseas" },
    { label: "e-book", to: "/e-book" },
    { label: "음반", to: "/music" },
  ];

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const authButton = (
    <Button>
      {auth ? (
        <Link
          to="/login"
          onClick={() => {
            setAuth(false);
            closeMenu();
          }}
        >
          로그아웃
        </Link>
      ) : (
        <Link to="/login" onClick={closeMenu}>
          로그인
        </Link>
      )}
    </Button>
  );

  return (
    <nav className="nav-container-outer">
      <div className="nav-container max-width">
        <Button
          className="nav-menu-button"
          onClick={() => setMenuOpen(true)}
        >
          <span className="material-symbols-outlined">menu</span>
        </Button>
        <ul className="nav-list">
          {navItems.map((item) => (
            <li className="nav-item" key={item.label}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="nav-buttons">
          {authButton}
          <Link to="/cart">
            <span className="material-symbols-outlined">shopping_cart</span>
          </Link>
        </div>
      </div>

      <div
        className={`nav-drawer-overlay ${menuOpen ? "is-open" : ""}`}
        onClick={closeMenu}
      />
      <aside className={`nav-drawer ${menuOpen ? "is-open" : ""}`}>
        <div className="nav-drawer-header">
          <span className="nav-drawer-title">메뉴</span>
          <Button className="nav-drawer-close" onClick={closeMenu}>
            <span className="material-symbols-outlined">close</span>
          </Button>
        </div>
        <ul className="nav-drawer-list">
          {navItems.map((item) => (
            <li className="nav-drawer-item" key={item.label}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? "active" : "")}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="nav-drawer-buttons">{authButton}</div>
      </aside>
    </nav>
  );
}
