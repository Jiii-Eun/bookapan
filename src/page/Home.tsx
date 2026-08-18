import { Link } from "react-router-dom";
import { useNavigateLink } from "../hooks/useNavigate";

export default function Home() {
  return (
    <>
      <div>Home</div>
      <Link to="/login">Login</Link>
      <button onClick={useNavigateLink("/register")}>Register</button>
    </>
  );
}
