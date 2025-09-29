import { Link } from 'react-router-dom';

const Nav = () => (
    <div className={"flex w-full bg-red-500"}>
      <Link to="/">LOGO</Link>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/history">History</Link>
    </div>
);

export default Nav;