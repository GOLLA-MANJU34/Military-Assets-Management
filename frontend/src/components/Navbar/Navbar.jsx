import { Link } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  return (
    <div className="nav">
      <Link to="/dashboard">Dashboard</Link>

      <Link to="/purchases">Purchases</Link>

      <Link to="/transfers">Transfers</Link>

      <Link to="/assignments">Assignments</Link>
    </div>
  );
}

export default Navbar;
