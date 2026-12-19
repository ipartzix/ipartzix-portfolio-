import { useState, useRef, useEffect } from 'react';
import { Download, ExternalLink, Copy, Play, Sparkles } from 'lucide-react';
import { PROFILE, TERMINAL_LOGS } from '../data/portfolioData';

const PROFILE_JSON_LINES = [
  '{',
  '  "name": "Partha Paul",',
  '  "role": "Machine Learning Engineer & Student Researcher",',
  '  "education": "B.Tech CSE @ GIMT (Expected July 2027)",',
  '  "gpa": { "latest_year": 8.7, "cgpa": "~8.0/10" },',
  '  "flagship": {',
  '    "banking_intent": "92.5% Banking77 (Qwen3-0.6B + LoRA)",',
  '    "leafscan_ai": "95.47% test acc (EfficientNet-B0)"',
  '  },',
  '  "publications": ["IGI Global 2025 (BCI)", "IGI Global 2026 (GenAI)"]',
  '}',
];

export default function Hero({ onCopyEmail, onShowToast }) {
  const [logs, setLogs] = useState(TERMINAL_LOGS);
  const [running, setRunning] = useState(false);
  const [termTab, setTermTab] = useState('eval');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs]);

  const handleRunSimulation = () => {
    if (running) return;
    setRunning(true);
    setLogs([]);

    TERMINAL_LOGS.forEach((item, idx) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, item]);
        if (idx === TERMINAL_LOGS.length - 1) {
          setRunning(false);
          onShowToast('Evaluation complete! Banking77 v2 acc: 92.5%');
        }
      }, (idx + 1) * 320);
    });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-grid wrap">
        <div className="hero-left">
          <div className="hero-pills-row">
            <div className="badge-status">
              <span className="pulsing-dot" />
              {PROFILE.statusText}
            </div>
            <a href="#projects" className="release-pill">
              <Sparkles size={13} />
              <span>Main Project: Banking Intent (92.5%) →</span>
            </a>
          </div>

          <h1 className="hero-title">
            Machine Learning Engineer <br />
            <span className="gradient-text">{PROFILE.name}</span>
          </h1>

          <h3 className="hero-subtitle">{PROFILE.tagline}</h3>

          <p className="hero-desc">{PROFILE.heroDescription}</p>

          <div className="hero-stats-row">
            {PROFILE.stats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <div className="stat-val">{stat.value}</div>
                <div className="stat-lbl">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="cta-row">
            <a className="btn primary" href={PROFILE.resumeUrl} download>
              <Download size={17} />
              Download Resume
            </a>
            <a
              className="btn outline"
              href="https://github.com/ipartzix/banking-intent-intelligence"
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={17} />
              Banking Intent Repo
            </a>
            <button type="button" className="btn outline" onClick={onCopyEmail}>
              <Copy size={17} />
              Copy Email
            </button>
          </div>

          <div className="social-bar">
            <span className="social-bar-label">PROFILES:</span>
            <div className="social-icons-wrapper">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  title={s.name}
                  aria-label={s.name}
                >
                  <img src={s.icon} alt={s.name} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-widget-container">
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot-btn dot-red" />
                <span className="dot-btn dot-yellow" />
                <span className="dot-btn dot-green" />
              </div>
              <div className="terminal-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={termTab === 'eval'}
                  className={`terminal-tab ${termTab === 'eval' ? 'active' : ''}`}
                  onClick={() => setTermTab('eval')}
                >
                  eval_v2.py
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={termTab === 'json'}
                  className={`terminal-tab ${termTab === 'json' ? 'active' : ''}`}
                  onClick={() => setTermTab('json')}
                >
                  profile.json
                </button>
              </div>
              <span className="t-badge">Qwen3-0.6B + LoRA</span>
            </div>

            <div className="terminal-body" ref={bodyRef}>
              {termTab === 'eval'
                ? logs.map((line, i) => (
                    <div className="t-line" key={i}>
                      {line.type === 'cmd' ? (
                        <>
                          <span className="t-prompt">$</span>{' '}
                          <span className="t-cmd">{line.text.replace('$ ', '')}</span>
                        </>
                      ) : (
                        <span
                          className={`t-out ${
                            line.type === 'success'
                              ? 't-success'
                              : line.type === 'accent'
                              ? 't-accent'
                              : ''
                          }`}
                        >
                          {line.text}
                        </span>
                      )}
                    </div>
                  ))
                : PROFILE_JSON_LINES.map((line, i) => (
                    <div className="t-line t-accent" key={i}>
                      {line}
                    </div>
                  ))}
            </div>

            <div className="terminal-actions">
              <span className="t-out" style={{ fontSize: '0.75rem' }}>
                PyTorch · PEFT LoRA · Qwen3-0.6B
              </span>
              <button
                type="button"
                className="btn primary sm"
                onClick={handleRunSimulation}
                disabled={running}
              >
                <Play size={12} fill="currentColor" />
                <span>{running ? 'Running...' : 'Run Inference'}</span>
              </button>
            </div>
          </div>

          <div className="profile-subcard glass-card">
            <img src={PROFILE.avatarUrl} alt="Partha Paul Avatar" className="profile-thumb-lg" />
            <div>
              <div className="p-sub-name">{PROFILE.name}</div>
              <div className="p-sub-role">{PROFILE.role}</div>
              <div className="p-sub-tags">
                <span className="p-tag-pill highlight-pill">PyTorch</span>
                <span className="p-tag-pill highlight-pill">LoRA / LLMs</span>
                <span className="p-tag-pill">Computer Vision</span>
                <span className="p-tag-pill">GPA 8.7/10</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
