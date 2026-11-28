import { useState } from 'react'
import { certifications } from '../data/content'

const FILTERS = [
  { id: 'all',    label: 'All' },
  { id: 'cert',   label: 'Certifications' },
  { id: 'course', label: 'Courses' },
]

function CertCard({ item, delay }) {
  const Wrapper = item.link ? 'a' : 'div'
  const props = item.link ? { href: item.link, target: '_blank', rel: 'noreferrer' } : {}

  return (
    <Wrapper {...props} className={`cert-card reveal ${delay ? `reveal-delay-${delay}` : ''}`}>
      <div className="cert-top">
        <div className="cert-issuer-badge">{item.issuerShort}</div>
        <span className={`cert-kind ${item.kind}`}>
          {item.kind === 'cert' ? '✓ Certified' : '◆ Course'}
        </span>
      </div>

      <div className="cert-name">{item.name}</div>
      <div className="cert-meta">
        {item.issuer} <span className="cert-dot">·</span> {item.date}
      </div>

      <div className="cert-skills">
        {item.skills.map(s => <span key={s} className="project-tag">{s}</span>)}
      </div>

      <div className="cert-footer">
        <span className="cert-id">{item.credentialId ? `id: ${item.credentialId}` : 'completed'}</span>
        {item.link && <span className="cert-verify">verify ↗</span>}
      </div>
    </Wrapper>
  )
}

export default function Certifications() {
  const [filter, setFilter] = useState('all')
  const items = certifications.filter(c => filter === 'all' || c.kind === filter)
  const count = kind => certifications.filter(c => kind === 'all' || c.kind === kind).length
  // Only show filters when there's a mix of certifications and courses
  const showFilters = count('cert') > 0 && count('course') > 0

  return (
    <section id="certifications" className="section-divider">
      <div className="section-header reveal">
        <span className="section-num">05.</span>
        <h2 className="section-title">Certifications &amp; Courses</h2>
        <div className="section-line" />
      </div>

      {showFilters && <div className="cert-filters reveal">
        {FILTERS.map(f => (
          <button
            key={f.id}
            className={`cert-filter ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label} <span className="cert-filter-count">{count(f.id)}</span>
          </button>
        ))}
      </div>}

      <div className="cert-grid">
        {items.map((item, i) => (
          <CertCard key={item.id} item={item} delay={i % 3 > 0 ? i % 3 : null} />
        ))}
      </div>
    </section>
  )
}
