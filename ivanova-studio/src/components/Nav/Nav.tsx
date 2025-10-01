import { Link } from "react-router-dom";
import classes from "./Nav.module.css";
import { AddIcon, LogoutIcon } from "../../assets/icons";

const Nav = () => (
  <div className={classes.mainNavWrapper}>
    <div className={classes.navButtonsWrapper}>
      <div className={classes.buttonContainer}>
        <Link className={classes.navBtn} to="/today-appointments">
          Today
        </Link>
      </div>
      <div className={classes.buttonContainer}>
        <Link className={classes.navBtn} to="/all-appointments">
          All
        </Link>
      </div>
      <div
        className={classes.buttonContainer + " " + classes.relativeContainer}
      >
        <button className={classes.addButton}>
          <AddIcon color={"red"} />
        </button>
      </div>
      <div className={classes.buttonContainer}>
        <Link className={classes.navBtn} to="/clients">
          Clients
        </Link>
      </div>
      <div className={classes.buttonContainer}>
        <button className={classes.navBtn}>
          <LogoutIcon color={"red"} />
        </button>
      </div>
    </div>
  </div>
);

export default Nav;
