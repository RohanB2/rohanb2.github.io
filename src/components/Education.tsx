import { education } from '../data/content'

export default function Education() {
  return (
    <section className="portfolio-section">
      <h2>Education</h2>
      {education.map((school) => (
        <article key={school.institution} className="content-item">
          <h3 className="content-title">{school.institution}</h3>
          <div className="content-details">
            <p>{school.degree}{school.gpa && ` · GPA ${school.gpa}`}</p>
            <h4>Coursework</h4>
            <ul className="content-desc">
              {school.courses.map((course) => <li key={course}>{course}</li>)}
            </ul>
            <h4>{school.activitiesLabel}</h4>
            <p className="content-desc">{school.activities}</p>
          </div>
        </article>
      ))}
    </section>
  )
}
