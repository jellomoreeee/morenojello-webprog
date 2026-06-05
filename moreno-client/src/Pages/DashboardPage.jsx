const users = [
  { id: 1, firstName: 'John', lastName: 'Snow', age: 14, fullName: 'John Snow' },
  { id: 2, firstName: 'Cersei', lastName: 'Lannister', age: 31, fullName: 'Cersei Lannister' },
  { id: 3, firstName: 'Jaime', lastName: 'Lannister', age: 31, fullName: 'Jaime Lannister' },
  { id: 4, firstName: 'Arya', lastName: 'Stark', age: 11, fullName: 'Arya Stark' },
  { id: 5, firstName: 'Daenerys', lastName: 'Targaryen', age: 20, fullName: 'Daenerys Targaryen' },
];

const barGroups = [
  { label: 'Q1', seriesA: 32, seriesB: 42 },
  { label: 'Q2', seriesA: 38, seriesB: 8 },
  { label: 'Q3', seriesA: 24, seriesB: 40 },
  { label: 'Q4', seriesA: 34, seriesB: 30 },
];

const DashboardPage = () => {
  return (
    <section className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <p className="dashboard-brand">Dashboard</p>
        <nav className="dashboard-menu">
          <a className="dashboard-menu-item active" href="#reports">Reports</a>
          <a className="dashboard-menu-item" href="#users">Users</a>
        </nav>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <span>Dashboard</span>
          <div className="dashboard-actions">
            <input type="search" placeholder="Search..." aria-label="Search dashboard" />
            <button type="button">Logout</button>
          </div>
        </header>

        <div className="dashboard-content">
          <h1>Dashboard</h1>

          <div className="dashboard-stats">
            <article>
              <p>Total Users</p>
              <strong>9</strong>
            </article>
            <article>
              <p>Average Age</p>
              <strong>47.8</strong>
            </article>
          </div>

          <div className="dashboard-grid" id="reports">
            <article className="dashboard-panel">
              <div className="chart-legend">
                <span><i className="blue-dot" />Series 1</span>
                <span><i className="orange-dot" />Series 2</span>
              </div>
              <div className="bar-chart">
                {barGroups.map((group) => (
                  <div className="bar-group" key={group.label}>
                    <div className="bar-pair">
                      <span className="bar blue" style={{ height: `${group.seriesA}%` }} />
                      <span className="bar orange" style={{ height: `${group.seriesB}%` }} />
                    </div>
                    <small>{group.label}</small>
                  </div>
                ))}
              </div>
            </article>

            <article className="dashboard-panel pie-panel">
              <div className="pie-chart" aria-label="Summary pie chart">
                <span>10</span>
                <span>15</span>
                <span>20</span>
              </div>
            </article>
          </div>

          <article className="dashboard-panel users-panel" id="users">
            <h2>Users Overview</h2>
            <table>
              <thead>
                <tr>
                  <th><input type="checkbox" aria-label="Select all users" /></th>
                  <th>ID</th>
                  <th>First name</th>
                  <th>Last name</th>
                  <th>Age</th>
                  <th>Full name</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td><input type="checkbox" aria-label={`Select ${user.fullName}`} /></td>
                    <td>{user.id}</td>
                    <td>{user.firstName}</td>
                    <td>{user.lastName}</td>
                    <td>{user.age}</td>
                    <td>{user.fullName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
