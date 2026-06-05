const monthlyData = [
  { label: 'Jan', marketing: 44, sales: 30 },
  { label: 'Feb', marketing: 36, sales: 48 },
  { label: 'Mar', marketing: 52, sales: 42 },
  { label: 'Apr', marketing: 46, sales: 50 },
  { label: 'May', marketing: 58, sales: 64 },
  { label: 'Jun', marketing: 62, sales: 55 },
];

const categoryData = [
  { label: 'Sales', value: 42, color: '#2563eb' },
  { label: 'Inventory', value: 28, color: '#f59e0b' },
  { label: 'Service', value: 18, color: '#fb7185' },
  { label: 'Support', value: 12, color: '#10b981' },
];

const ReportsPage = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="reports-page">
      <div className="page-heading no-print">
        <div>
          <p className="eyebrow">Printable PDF</p>
          <h1>Reports Summary</h1>
        </div>
        <button className="primary-action" type="button" onClick={handlePrint}>
          Print / Save PDF
        </button>
      </div>

      <div className="print-sheet" id="print-report">
        <header className="print-header">
          <div>
            <p className="eyebrow">Monthly Performance</p>
            <h2>Reports Summary</h2>
          </div>
          <p>Generated for Laboratory 6 dashboard enhancement.</p>
        </header>

        <article className="report-card">
          <h3>Monthly Report Graph</h3>
          <p>Track monthly performance by comparing marketing and sales activity.</p>
          <div className="chart-legend">
            <span><i className="blue-dot" />Marketing</span>
            <span><i className="orange-dot" />Sales</span>
          </div>
          <div className="bar-chart report-bar-chart">
            {monthlyData.map((month) => (
              <div className="bar-group" key={month.label}>
                <div className="bar-pair">
                  <span className="bar blue" style={{ height: `${month.marketing}%` }} />
                  <span className="bar orange" style={{ height: `${month.sales}%` }} />
                </div>
                <small>{month.label}</small>
              </div>
            ))}
          </div>
        </article>

        <article className="report-card report-split">
          <div>
            <h3>Report Category Chart</h3>
            <p>Summary distribution of category activity for the current reporting period.</p>
          </div>
          <div className="pie-chart report-pie" aria-label="Report category chart" />
          <ul className="report-key">
            {categoryData.map((item) => (
              <li key={item.label}>
                <span style={{ backgroundColor: item.color }} />
                {item.label}
                <strong>{item.value}%</strong>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};

export default ReportsPage;
