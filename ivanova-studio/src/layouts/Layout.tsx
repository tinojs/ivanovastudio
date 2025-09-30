import { Outlet } from "react-router-dom";
import Nav from "../components/Nav/Nav";
import classes from "./Layout.module.css";
const Layout = () => (
  <div>
    <Nav />
    <main className={classes.mainLayout}>
      <Outlet />
    </main>
  </div>
);

export default Layout;
