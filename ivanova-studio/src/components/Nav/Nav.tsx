import { Link } from "react-router-dom";
import classes from "./Nav.module.css";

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
        <button className={classes.addButton}>+</button>
      </div>
      <div className={classes.buttonContainer}>
        <Link className={classes.navBtn} to="/history">
          HISTORY
        </Link>
      </div>
      <div className={classes.buttonContainer}>
        <button className={classes.navBtn}>Logout</button>
      </div>
    </div>
  </div>
);

export default Nav;
