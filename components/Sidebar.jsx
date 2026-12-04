
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside aria-label="Dashboard sidebar">
      <nav aria-label="Sidebar navigation">
        <ul>
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/users">Users</Link></li>
          <li><Link to="/reports">Reports</Link></li>
          <li><Link to="/settings">Settings</Link></li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
