import { Award, GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION, ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

export default function Education() {
  return (
    <>
      <section id="education" className="section">
        <div className="wrap">
          <div className="section-header">
            <div className="section-eyebrow">Academic Path</div>
            <h2>
              Academic <span className="gradient-text">Education &amp; GPA</span>
            </h2>
            <p className="section-subtitle">
              Structured academic progression in Computer Science &amp; Engineering.
            </p>
          </div>

          <div className="edu-ladder">
            {EDUCATION.map((edu, index) => {
              const isCurrent = index === 0;
              return (
                <div
                  key={edu.degree}
                  className={`edu-ladder-step ${isCurrent ? 'is-current' : ''}`}
                >
                  <div className="edu-ladder-node" aria-hidden="true">
                    <span className="edu-node-core" />
                  </div>

                  <div className={`glass-card edu-ladder-card ${isCurrent ? 'featured-project-card' : ''}`}>
                    <div className="edu-card-top">
                      <span className="edu-date-badge">
                        <Calendar size={13} />
                        {edu.date}
                      </span>
                      <span className={`edu-stage-pill ${isCurrent ? 'stage-active' : ''}`}>
                        {isCurrent ? 'Current Degree' : index === 1 ? 'Higher Secondary' : 'Secondary'}
                      </span>
                    </div>

                    <h3 className="edu-degree">
                      <GraduationCap
                        size={19}
                        color="var(--accent-cyan)"
                        style={{ display: 'inline', verticalAlign: '-3px', marginRight: '8px' }}
                      />
                      {edu.degree}
                    </h3>

                    <p className="edu-inst">
                      <strong>{edu.institution}</strong>
                    </p>
                    <p className="edu-detail">{edu.detail}</p>

                    <div className="edu-score-pills">
                      {edu.scores.map((s) => (
                        <span key={s} className="edu-score-pill">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="resume" className="section">
        <div className="wrap">
          <div className="section-header">
            <div className="section-eyebrow">Credentials</div>
            <h2>
              Achievements &amp; <span className="gradient-text">Certifications</span>
            </h2>
            <p className="section-subtitle">
              Verified ML credentials from DeepLearning.AI, ISRO (IIRS), and Microsoft Learn.
            </p>
          </div>

          <div className="glass-card pub-card">
            <div className="two-col">
              <div>
                <h3
                  style={{
                    fontSize: '1.3rem',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <Award size={20} color="var(--accent-cyan)" />
                  Key MLE Achievements
                </h3>
                <ul className="cs-topics-list">
                  {ACHIEVEMENTS.map((item) => (
                    <li key={item} className="cs-topic-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.6rem' }}>
                  Certifications &amp; Courses
                </h3>
                <p style={{ marginBottom: '1rem' }}>
                  <a
                    className="btn outline sm"
                    href="https://learn.microsoft.com/en-us/users/ipartzix"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Microsoft Learn Profile →
                  </a>
                </p>
                <ul className="project-highlights" style={{ fontSize: '0.92rem' }}>
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.name}>
                      <strong>{c.name}</strong> — {c.issuer} · <em>{c.date}</em>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
