const barGroups = [
  { label: 'Q1', seriesA: 32, seriesB: 42 },
  { label: 'Q2', seriesA: 38, seriesB: 8 },
  { label: 'Q3', seriesA: 24, seriesB: 40 },
  { label: 'Q4', seriesA: 34, seriesB: 30 },
];

const DashboardPage = () => {
  return (
    <section className="dashboard-overview">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Overview</h1>
        </div>
      </div>

      <div className="dashboard-stats">
        <article>
          <p>Total Users</p>
          <strong>4</strong>
        </article>
        <article>
          <p>Active Users</p>
          <strong>3</strong>
        </article>
        <article>
          <p>Reports Ready</p>
          <strong>2</strong>
        </article>
      </div>

      <div className="dashboard-grid">
        <article className="dashboard-panel">
          <h2>Monthly Activity</h2>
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
          <h2>Category Share</h2>
          <div className="pie-chart" aria-label="Summary pie chart">
            <span>10</span>
            <span>15</span>
            <span>20</span>
          </div>
        </article>
      </div>
    </section>
  );
};

export default DashboardPage;
