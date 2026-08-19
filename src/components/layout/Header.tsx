import { Link } from "react-router-dom";
import Search from "../Search";
import NavBar from "../NavBar";

export default function Header({
  auth,
  setAuth,
}: {
  auth: boolean;
  setAuth: (auth: boolean) => void;
}) {
  return (
    <header>
      <NavBar auth={auth} setAuth={setAuth} />
      <div className="header-container max-width">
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
