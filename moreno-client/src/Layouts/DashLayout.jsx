import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const navigation = [
  { label: 'Dashboard', to: '/dashboard', icon: 'D' },
  { label: 'Reports', to: '/dashboard/reports', icon: 'R' },
  { label: 'Users', to: '/dashboard/users', icon: 'U' },
];

const DashboardLayout = () => {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    // Add any token clearing or auth state resetting logic here
    navigate('/auth/signin');
  };

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <NavLink to="/dashboard" className="dashboard-title">
          Dashboard
        </NavLink>

        <div className="dashboard-header-actions">
          <label className="visually-hidden" htmlFor="dashboard-search">
            Search
          </label>
            <input
              id="dashboard-search"
              type="search"
              placeholder="Search..."
            className="dashboard-search"
            />
            <button
              onClick={handleLogout}
            className="logout-button"
            >
              Logout
            </button>
          </div>
      </header>

      <div className="dashboard-frame">
        <aside className="dashboard-sidebar">
          <nav className="dashboard-menu">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) =>
                  `dashboard-menu-item ${isActive ? 'active' : ''}`
                }
              >
                <span className="dashboard-menu-icon">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
