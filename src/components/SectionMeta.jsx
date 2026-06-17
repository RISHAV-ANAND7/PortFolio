export default function SectionMeta({ index, label }) {
  return (
    <div className="section-meta" aria-hidden="true">
      <span className="meta-line" />
      <span>SECTION_{index} // {label}</span>
      <span className="timestamp">{new Date().toISOString().slice(0, 10)}</span>
    </div>
  )
}
