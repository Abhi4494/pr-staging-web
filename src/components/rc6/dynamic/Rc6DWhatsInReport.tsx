/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages, react/no-unescaped-entities -- dynamic port of the static v6 section; markup kept 1:1 */

export default function Rc6DWhatsInReport({ name }: { name: string }) {
  return (
    <>
      
    <section id="inside">
      <div className="get-panel">
        <span className="eyebrow">Inside the Full Report</span>
        <h2>Everything You Need to Plan {name} Purchases</h2>
        <p className="lead">Go beyond the headline number with data your sourcing and finance teams can act on.</p>
        <div className="get-grid">
          <div className="get-item"><h3><span aria-hidden="true">📍</span> Regional Prices</h3><p>Assessments by region and Incoterm basis (FOB, CIF, EXW).</p></div>
          <div className="get-item"><h3><span aria-hidden="true">📈</span> Historical Charts</h3><p>Downloadable data to benchmark contracts and spot patterns.</p></div>
          <div className="get-item"><h3><span aria-hidden="true">🔮</span> Short-Term Forecast</h3><p>Analyst-backed outlook with the drivers behind each move.</p></div>
          <div className="get-item"><h3><span aria-hidden="true">🏭</span> Supplier Insights</h3><p>Shortlist of relevant suppliers to support negotiation.</p></div>
          <div className="get-item"><h3><span aria-hidden="true">⚖️</span> Supply-Demand View</h3><p>Feedstock, capacity and end-use demand explained simply.</p></div>
          <div className="get-item"><h3><span aria-hidden="true">🎯</span> Custom Requests</h3><p>Specific grade, region or currency? We will tailor it.</p></div>
        </div>
        <a href="#get-report" data-open-popup className="btn btn-primary" data-cta="inside">Get My Free Sample →</a>
      </div>
    </section>

    
    </>
  );
}
