export default function LabSection({ children }) {
  return (
    <section className="lab section" id="try">
      <div className="container">
        <div className="section-head">
          <span className="label">Try It Live</span>
          <h2 className="section-title">Cause a Problem. See Who Gets Told.</h2>
          <p className="section-sub">A working simulation with sample data.</p>
        </div>
        {children}
      </div>
    </section>
  )
}
