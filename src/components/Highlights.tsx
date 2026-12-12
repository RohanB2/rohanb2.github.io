import { programs } from '../data/content'

export default function Highlights() {
  return (
    <section className="portfolio-section">
      <h2>Competitions and programs</h2>
      {programs.map((program) => (
        <article key={program.title} className="content-item">
          <h3 className="content-title">{program.title}</h3>
          <div className="content-details">
            <p className="content-meta">{program.date}</p>
            <p className="content-desc">{program.description}</p>
          </div>
        </article>
      ))}
    </section>
  )
}
