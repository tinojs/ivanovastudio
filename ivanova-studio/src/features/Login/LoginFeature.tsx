import Input from "../../common/components/Input/Input";
import classes from "./Login.module.css";
interface LoginFeatureProps {
  credentials: { username: string; password: string };
  handleCredentialsChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export const LoginFeature = ({
  credentials,
  handleSubmit,
  handleCredentialsChange,
}: LoginFeatureProps) => {
  return (
    <form className={classes.mainLoginWrapper} onSubmit={handleSubmit}>
      {/* <h2>Ivanova's Studio</h2> */}
      <Input
        label="Username"
        name="username"
        value={credentials.username}
        onChange={handleCredentialsChange}
        error={credentials.username ? "" : "Username is required"}
      ></Input>
      <Input
        label="Password"
        name="password"
        required
        value={credentials.password}
        type="password"
        onChange={handleCredentialsChange}
        error={credentials.password ? "" : "Password is required"}
      ></Input>

      <button className={classes.loginBtn} type="submit">
        Login
      </button>
    </form>
  );
};
