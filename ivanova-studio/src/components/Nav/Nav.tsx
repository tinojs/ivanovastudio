import { Link } from "react-router-dom";
import classes from "./Nav.module.css";

const Nav = () => (
  <div className={classes.mainNavWrapper}>
    <div>
      <Link className={classes.mainNavLogo} to="/dashboard">
        Ivanova's Studio
      </Link>
    </div>
    <div className={classes.navButtonsWrapper}>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/history">History</Link>
      <button>Logout</button>
    </div>
  </div>
);

export default Nav;
