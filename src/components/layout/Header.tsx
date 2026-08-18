import { Link } from "react-router-dom";
import Search from "../Search";
import NavBar from "../NavBar";

export default function Header() {
  return (
    <header>
      <NavBar />
      <div className="header-container">
        <h1 className="logo">
          <Link to="/">
            책방<span className="dot">.</span>
          </Link>
        </h1>

        <Search />
      </div>
    </header>
  );
}
