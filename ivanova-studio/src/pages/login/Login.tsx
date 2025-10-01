import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { LoginFeature } from "../../features/Login/LoginFeature";

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem("auth_token", "true");
    navigate("/today-appointments");
  };
  const handleCredentialsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    const value = e.target.value;
    setCredentials({ ...credentials, [name]: value });
  };

  return (
    <LoginFeature
      credentials={credentials}
      handleSubmit={handleSubmit}
      handleCredentialsChange={handleCredentialsChange}
    />
  );
};

export default Login;
