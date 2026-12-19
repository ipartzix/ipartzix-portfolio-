import { ExternalLink } from 'lucide-react';
import { PUBLICATIONS } from '../data/portfolioData';

export default function Publications() {
  return (
    <section id="publications" className="section">
      <div className="wrap">
        <div className="section-header">
          <div className="section-eyebrow">Peer-Reviewed Research</div>
          <h2>
            Research &amp; <span className="gradient-text">Publications (2)</span>
          </h2>
          <p className="section-subtitle">
            Peer-reviewed academic research published in Brain-Computer Interfaces and Generative AI systems.
          </p>
        </div>

        <div className="publications-list-grid">
          {PUBLICATIONS.map((pub) => (
            <article key={pub.title} className="glass-card pub-card">
              <span className="pub-tag">{pub.tag}</span>
              <h3 className="pub-title">{pub.title}</h3>
              <p className="pub-authors">
                Authors: <strong>{pub.authors}</strong>
              </p>
              <p className="pub-venue">
                Published in <strong>{pub.venue}</strong>
              </p>

              <p
                className="pub-summary-text"
                style={{
                  borderLeftColor: pub.accent === 'purple' ? 'var(--accent-purple)' : 'var(--accent-cyan)',
                }}
              >
                <strong>Summary:</strong> {pub.summary}
              </p>

              <div className="pub-highlights">
                {pub.highlights.map((h) => (
                  <div className="pub-h-item" key={h.val}>
                    <div className="pub-h-val">{h.val}</div>
                    <div className="pub-h-lbl">{h.lbl}</div>
                  </div>
                ))}
              </div>

              <a className="btn primary" href={pub.url} target="_blank" rel="noreferrer">
                <span>View Publication on IGI Global</span>
                <ExternalLink size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
