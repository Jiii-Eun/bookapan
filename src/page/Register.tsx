import { useState } from "react";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    switch (name) {
      case "name":
        setName(value);
        break;
      case "email":
        setEmail(value);
        break;
      case "password":
        setPassword(value);
        break;
      case "passwordConfirm":
        setPasswordConfirm(value);
        break;
    }
  };

  return (
    <>
      <div>
        <h2 className="auth-title">회원가입</h2>
        <div className="auth-form-container register-form-container">
          <div className="auth-form-input-container">
            <form>
              <Input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={onChange}
                label="이름"
              />
            </form>
            <form>
              <Input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={onChange}
                label="이메일"
              />
            </form>
            <form>
              <Input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={onChange}
                label="비밀번호"
              />
            </form>
            <form>
              <Input
                type="password"
                id="passwordConfirm"
                name="passwordConfirm"
                value={passwordConfirm}
                onChange={onChange}
                label="비밀번호 확인"
              />
            </form>
            <Button type="submit" className="auth-form-button">
              회원가입
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
