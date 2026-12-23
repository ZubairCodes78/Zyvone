const steps = [
  ['Scope', 'We map the customer journey and decide what belongs in the first release.', 'A feature list and build plan'],
  ['Prototype', 'Try the main workflow on your phone or laptop before development starts.', 'A clickable prototype'],
  ['Launch', 'We build, test on real devices and walk your team through the finished product.', 'A live product and handover'],
]

export function Process() {
  return (
    <section className="wrap roadmap">
      <div className="split-heading"><h2>How we <em>work.</em></h2></div>
      <ol>{steps.map(([title, copy, handoff], i) => (
        <li key={title}>
          <span className="studio-label">Phase 0{i+1}</span>
          <h3>{title}</h3><p>{copy}</p><strong>{handoff}</strong>
        </li>
      ))}</ol>
    </section>
  )
}
