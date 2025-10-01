import { Outlet } from "react-router-dom";
import Nav from "../components/Nav/Nav";
import classes from "./Layout.module.css";
const Layout = () => (
  <>
    <div className={classes.mainContent}>
      <Outlet />
    </div>
    <Nav />
  </>
);

export default Layout;
