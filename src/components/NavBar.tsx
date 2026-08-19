import { Link, NavLink } from "react-router-dom";
import Button from "./common/Button";

export default function NavBar({
  auth,
  setAuth,
}: {
  auth: boolean;
  setAuth: (auth: boolean) => void;
}) {
  const navItems = [
    { label: "Home", to: "/" },
    { label: "국내도서", to: "/domestic" },
    { label: "해외도서", to: "/overseas" },
    { label: "e-book", to: "/e-book" },
    { label: "음반", to: "/music" },
  ];
  return (
    <nav className="nav-container-outer">
      <div className="nav-container max-width">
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
          <Button>
            {auth ? (
              <Link to="/login" onClick={() => setAuth(false)}>
                로그아웃
              </Link>
            ) : (
              <Link to="/login">로그인</Link>
            )}
          </Button>
          {/* 
          <Button>
            <Link to="/register">회원가입</Link>
          </Button>
          */}
          <Link to="/cart">
            <span className="material-symbols-outlined">shopping_cart</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
