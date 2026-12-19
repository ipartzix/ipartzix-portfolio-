import { useState } from 'react';
import { Layers, ExternalLink, Sparkles, BarChart3, ShieldCheck, TrendingUp } from 'lucide-react';
import { MAIN_PROJECT, PROJECTS } from '../data/portfolioData';

const PROJECT_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'llm', label: 'LLM & GenAI' },
  { id: 'cv', label: 'Computer Vision' },
  { id: 'systems', label: 'Systems & DSA' },
  { id: 'db', label: 'Databases' },
];

const PLAYGROUND_SAMPLES = [
  {
    id: 'card_arrival',
    prompt: 'My new card has not arrived yet, how can I track delivery?',
    intent: 'card_arrival',
    status: 'IN_SCOPE',
    score: '-0.11 (above tau -0.44)',
    tokens: '27 tokens (vs ~571)',
  },
  {
    id: 'lost_phone',
    prompt: 'I lost my phone, how do I freeze my account immediately?',
    intent: 'lost_or_stolen_phone',
    status: 'IN_SCOPE',
    score: '-0.18 (above tau -0.44)',
    tokens: '26 tokens (vs ~571)',
  },
  {
    id: 'charged_twice',
    prompt: 'I was charged twice for the same card transaction today.',
    intent: 'transaction_charged_twice',
    status: 'IN_SCOPE',
    score: '-0.09 (above tau -0.44)',
    tokens: '26 tokens (vs ~571)',
  },
  {
    id: 'oos_japan',
    prompt: 'What is the capital of Japan?',
    intent: 'out_of_scope',
    status: 'OUT_OF_SCOPE',
    score: 'Rejected by v2 OOS class',
    tokens: '25 tokens (vs ~571)',
  },
];

const SCALING_DATA = [
  { label: '950 examples (10%)', pct: 75.5, extra: '6.25% invalid' },
  { label: '2,375 examples (25%)', pct: 84.75, extra: '1.0% invalid' },
  { label: '4,751 examples (50%)', pct: 89.5, extra: '0.5% invalid' },
  { label: '9,503 examples (100%)', pct: 91.25, extra: '0.0% invalid' },
];

const OOS_DATA = [
  { label: 'v1 + threshold (oos_test)', pct: 68.6, extra: '~5% false reject' },
  { label: 'v2 model alone (oos_test)', pct: 96.1, extra: '0.25% false reject' },
  { label: 'v2 model alone (oos_hard)', pct: 84.4, extra: '27 / 32 caught' },
  { label: 'v2 + tau -0.44 (oos_hard)', pct: 96.9, extra: '31 / 32 caught' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [analysisTab, setAnalysisTab] = useState('benchmark');
  const [sampleId, setSampleId] = useState('card_arrival');

  const activeSample = PLAYGROUND_SAMPLES.find((s) => s.id === sampleId) || PLAYGROUND_SAMPLES[0];
  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="section-header">
          <div className="section-eyebrow">Selected Work</div>
          <h2>
            Machine Learning <span className="gradient-text">Engineering Projects</span>
          </h2>
          <p className="section-subtitle">
            Fine-tuned language models, computer vision systems, and distributed systems from{' '}
            <a
              href="https://github.com/ipartzix"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}
            >
              github.com/ipartzix
            </a>
            .
          </p>
        </div>

        <div className="projects-grid">
          {/* Main Flagship Project */}
          <article className="glass-card project-card featured-project-card flagship-span">
            <div className="project-top">
              <div className="project-badge-row">
                <span className="project-tag">{MAIN_PROJECT.badge}</span>
                <Layers size={20} color="var(--accent-cyan)" />
              </div>

              <h3 className="project-title">{MAIN_PROJECT.title}</h3>
              <p className="project-desc">{MAIN_PROJECT.description}</p>

              <div className="flagship-metrics-grid">
                {MAIN_PROJECT.metrics.map((m) => (
                  <div className="flagship-metric-box" key={m.label}>
                    <div className="flagship-metric-val">{m.value}</div>
                    <div className="flagship-metric-lbl">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Interactive Inference Preview */}
              <div className="playground-box">
                <div className="playground-header">
                  <span className="playground-title">
                    <Sparkles size={14} />
                    INTERACTIVE CONSTRAINED-SCORING PREVIEW (v2)
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                    Click a customer query to inspect model output
                  </span>
                </div>

                <div className="playground-chips">
                  {PLAYGROUND_SAMPLES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`sample-chip ${sampleId === s.id ? 'active' : ''}`}
                      onClick={() => setSampleId(s.id)}
                    >
                      “{s.prompt}”
                    </button>
                  ))}
                </div>

                <div className="playground-result">
                  <div className="pg-stat">
                    <div className="pg-stat-lbl">Predicted Intent</div>
                    <div className="pg-stat-val">{activeSample.intent}</div>
                  </div>
                  <div className="pg-stat">
                    <div className="pg-stat-lbl">Scope Status</div>
                    <div
                      className={`pg-stat-val ${
                        activeSample.status === 'OUT_OF_SCOPE' ? 'is-oos' : 'is-valid'
                      }`}
                    >
                      {activeSample.status}
                    </div>
                  </div>
                  <div className="pg-stat">
                    <div className="pg-stat-lbl">Threshold Check</div>
                    <div className="pg-stat-val">{activeSample.score}</div>
                  </div>
                  <div className="pg-stat">
                    <div className="pg-stat-lbl">Prompt Efficiency</div>
                    <div className="pg-stat-val">{activeSample.tokens}</div>
                  </div>
                </div>
              </div>

              {/* 3-Mode Evaluation Switcher */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
                <button
                  type="button"
                  className={`tab-btn ${analysisTab === 'benchmark' ? 'active' : ''}`}
                  onClick={() => setAnalysisTab('benchmark')}
                >
                  <BarChart3 size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                  Model Benchmark
                </button>
                <button
                  type="button"
                  className={`tab-btn ${analysisTab === 'scaling' ? 'active' : ''}`}
                  onClick={() => setAnalysisTab('scaling')}
                >
                  <TrendingUp size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                  Data Scaling (10%→100%)
                </button>
                <button
                  type="button"
                  className={`tab-btn ${analysisTab === 'oos' ? 'active' : ''}`}
                  onClick={() => setAnalysisTab('oos')}
                >
                  <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                  OOS Rejection (v1→v2)
                </button>
              </div>

              {analysisTab === 'benchmark' && (
                <div className="benchmark-table-wrap">
                  <table className="benchmark-table">
                    <thead>
                      <tr>
                        <th>System (400 Held-Out Banking77 Messages)</th>
                        <th>Accuracy</th>
                        <th>Tokens / Query</th>
                        <th>Latency</th>
                        <th>Offline</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MAIN_PROJECT.benchmarks.map((row) => (
                        <tr key={row.system} className={row.highlight ? 'row-highlight' : ''}>
                          <td>{row.system}</td>
                          <td>{row.accuracy}</td>
                          <td>{row.tokens}</td>
                          <td>{row.latency}</td>
                          <td>{row.offline}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {analysisTab === 'scaling' && (
                <div className="scaling-bars">
                  {SCALING_DATA.map((row) => (
                    <div className="scaling-row" key={row.label}>
                      <span className="scaling-label">{row.label}</span>
                      <div className="scaling-track">
                        <div className="scaling-fill" style={{ width: `${row.pct}%` }} />
                      </div>
                      <span className="scaling-val">
                        {row.pct}% · {row.extra}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {analysisTab === 'oos' && (
                <div className="scaling-bars">
                  {OOS_DATA.map((row) => (
                    <div className="scaling-row" key={row.label}>
                      <span className="scaling-label">{row.label}</span>
                      <div className="scaling-track">
                        <div className="scaling-fill" style={{ width: `${row.pct}%` }} />
                      </div>
                      <span className="scaling-val">
                        {row.pct}% ({row.extra})
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <ul className="project-highlights">
                {MAIN_PROJECT.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="project-bottom">
              <div className="project-tech-badges">
                {MAIN_PROJECT.tech.map((t) => (
                  <span key={t.label} className={`tech-pill ${t.highlight ? 'highlight-pill' : ''}`}>
                    {t.label}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {MAIN_PROJECT.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link-btn"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={15} />
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Category Filter Tabs for Other Projects */}
        <div className="filter-tabs" style={{ marginTop: '2.5rem' }} role="tablist">
          {PROJECT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              className={`tab-btn ${filter === tab.id ? 'active' : ''}`}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`glass-card project-card ${project.featured ? 'featured-project-card' : ''}`}
            >
              <div className="project-top">
                <div className="project-badge-row">
                  <span className="project-tag">{project.badge}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <ul className="project-highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="project-bottom">
                <div className="project-tech-badges">
                  {project.tech.map((t, i) => (
                    <span
                      key={t}
                      className={`tech-pill ${project.featured && i < 2 ? 'highlight-pill' : ''}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-btn"
                    >
                      <span>{link.label}</span>
                      <ExternalLink size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
