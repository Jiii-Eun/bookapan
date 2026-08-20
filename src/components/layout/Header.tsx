import { Link } from "react-router-dom";
import SearchInput from "../SearchInput";
import NavBar from "../NavBar";

export default function Header({
  auth,
  setAuth,
}: {
  auth: boolean;
  setAuth: (auth: boolean) => void;
}) {
  return (
    <>
      <NavBar auth={auth} setAuth={setAuth} />
      <header>
        <div className="header-container max-width">
          <h1 className="logo">
            <Link to="/">
              책방<span className="dot">.</span>
            </Link>
          </h1>

          <SearchInput />
        </div>
      </header>
    </>
  );
}
