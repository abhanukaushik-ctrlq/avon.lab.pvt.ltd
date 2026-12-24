export default function ReportCard() {
  const rows = [
    {
      param: "Vitamin C (Ascorbic Acid)",
      method: "By titration",
      spec: "95.0 – 105.0%",
      result: "98.7%",
    },
    {
      param: "Heavy Metals (as Pb)",
      method: "By ICP-MS",
      spec: "≤ 10 ppm",
      result: "< 0.5 ppm",
    },
    {
      param: "Total Plate Count",
      method: "By pour plate",
      spec: "< 10,000 cfu/g",
      result: "120 cfu/g",
    },
    {
      param: "Total Ash",
      method: "By gravimetry",
      spec: "≤ 5.0%",
      result: "2.1%",
    },
  ];

  return (
    <div className="report-wrap" aria-label="Illustrative sample report preview">
      <div className="report-card">
        <div className="report-card__top">
          <div>
            <p className="report-card__kicker">Certificate of Analysis</p>
            <p className="report-card__doc">Sample preview · AV-2401</p>
          </div>
          <span className="report-card__tag">Illustrative</span>
        </div>

        <div className="report-card__meta">
          <div>
            <span>Product</span>
            <strong>Nutraceutical blend</strong>
          </div>
          <div>
            <span>Batch</span>
            <strong>AV-2401</strong>
          </div>
        </div>

        <div className="report-table" role="table" aria-label="Sample results">
          <div className="report-table__head" role="row">
            <span role="columnheader">Parameter</span>
            <span role="columnheader">Specification</span>
            <span role="columnheader">Result</span>
            <span role="columnheader">Status</span>
          </div>
          {rows.map((r) => (
            <div className="report-table__row" role="row" key={r.param}>
              <span className="report-table__param" role="cell">
                <strong>{r.param}</strong>
                <em>{r.method}</em>
              </span>
              <span role="cell">{r.spec}</span>
              <span role="cell" className="report-table__result">
                {r.result}
              </span>
              <span role="cell">
                <span className="pill pill--pass">Pass</span>
              </span>
            </div>
          ))}
        </div>

        <div className="report-card__foot">
          <span>Reviewed by QA</span>
          <span>Page 1 of 1</span>
        </div>
      </div>

      <div className="float-chip float-chip--one">
        <span className="dot dot--acid" aria-hidden="true" />
        NABL · {`ISO/IEC 17025:2017`}
      </div>
      <div className="float-chip float-chip--two">
        <strong>2 hrs</strong>
        <span>target quote response</span>
      </div>
    </div>
  );
}
