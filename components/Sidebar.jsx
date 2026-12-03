
function Sidebar() {
  return (
    <aside aria-label="Dashboard sidebar">
      <nav aria-label="Sidebar navigation">
        <ul>
          <li><a href="/">Dashboard</a></li>
          <li><a href="/users">Users</a></li>
          <li><a href="/reports">Reports</a></li>
          <li><a href="/settings">Settings</a></li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
