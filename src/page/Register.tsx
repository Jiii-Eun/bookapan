import { Link } from "react-router-dom";
import { useNavigateLink } from "../hooks/useNavigate";

export default function Register() {
  return (
    <>
      <div>Register</div>
      <Link to="/">Home</Link>
      <button onClick={useNavigateLink("/login")}>Login</button>
    </>
  );
}
