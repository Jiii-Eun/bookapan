import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({
  setAuth,
}: {
  setAuth?: (auth: boolean) => void;
}) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "email") {
      setEmail(value);
    } else if (name === "password") {
      setPassword(value);
    }
  };

  const onSubmit = () => {
    setAuth?.(true);
    navigate("/");
  };

  return (
    <>
      <div className="auth-container">
        <h2 className="auth-title">로그인</h2>
        <div className="auth-form-container">
          <div className="auth-form-input-container">
            <form onSubmit={onSubmit}>
              <Input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={onChange}
                label="ID 또는 E-Mail"
              />
              <Input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={onChange}
                label="비밀번호"
              />
            </form>
          </div>
          <Button type="submit" className="auth-form-button" onClick={onSubmit}>
            로그인
          </Button>
        </div>
        <Link to="/register" className="register-link">
          회원가입
        </Link>
      </div>
    </>
  );
}
