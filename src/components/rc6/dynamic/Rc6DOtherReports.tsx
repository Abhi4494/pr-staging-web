/**
 * "Other Related Reports" — one card per entry of the API's `pcr_report_list` (cost-analysis) and `mrr_report_list` (market reports),
 * the same lists + URL prefixes the live RD page uses. "Request Free Sample" links to the report's own request-sample page (cost-analysis: /requestsample, reports: /request-sample).
 */
export type Rc6OtherReport = { id: string; title: string; description: string; url: string; sampleUrl: string };

export default function Rc6DOtherReports({ reports }: { reports: Rc6OtherReport[] }) {
  return (
    <section id="other-reports">
      <div className="section-head">
        <h2>Other Related Reports</h2>
      </div>
      <div className="or-list">
        {reports.map((r, i) => (
          <article className="or-card" key={`${r.id}-${i}`}>
            <div className="or-head"><h3>{r.title}</h3></div>
            <div className="or-body">
              {r.description ? <p title={r.description}>{r.description}</p> : null}
              <div className="or-actions">
                <a className="or-btn or-btn-o" href={r.sampleUrl} target="_blank" rel="noopener" data-cta={`other-report-${i + 1}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M12 11v6M9.5 14.5 12 17l2.5-2.5" /></svg>Request Free Sample
                </a>
                <a className="or-btn or-btn-p" href={r.url} target="_blank" rel="noopener" data-cta={`other-report-${i + 1}-view`}>
                  View More<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
