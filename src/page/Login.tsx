import { Link } from "react-router-dom";
import { useNavigateLink } from "../hooks/useNavigate";

export default function Login() {
  return (
    <>
      <div>Login</div>
      <Link to="/">Home</Link>
      <button onClick={useNavigateLink("/register")}>Register</button>
    </>
  );
}
