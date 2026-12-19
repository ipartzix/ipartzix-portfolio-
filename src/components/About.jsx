import { BookOpen } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="section-header">
          <div className="section-eyebrow">Profile &amp; Focus</div>
          <h2>
            About <span className="gradient-text">My MLE Focus</span>
          </h2>
          <p className="section-subtitle">
            B.Tech CSE undergraduate focused on deep learning, computer vision, and LLM fine-tuning.
          </p>
        </div>

        <div className="about-grid">
          <div className="glass-card about-main-card">
            <p className="about-lead">
              I am a <strong>B.Tech CSE undergraduate (graduating July 2027)</strong> at GIMT (CGPA ~8.0/10, latest year GPA <strong>8.7/10</strong>) focused on <strong>deep learning, computer vision, and LLM fine-tuning</strong>.
            </p>
            <p>
              My latest project,{' '}
              <a
                href="https://github.com/ipartzix/banking-intent-intelligence"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}
              >
                Banking Intent Intelligence
              </a>
              , fine-tunes <strong>Qwen3-0.6B with LoRA</strong> to classify 77 banking intents at{' '}
              <strong>92.5% accuracy</strong> while rejecting out-of-scope queries and running offline on CPU with ~21x fewer input tokens than a zero-shot Gemini 3.5 Flash-Lite baseline. I also engineered{' '}
              <a
                href="https://github.com/ipartzix/crop-disease-detection"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}
              >
                LeafScanAI
              </a>{' '}
              (EfficientNet-B0, <strong>95.47% test accuracy</strong>) and co-authored <strong>2 peer-reviewed IGI Global publications</strong>.
            </p>

            <div className="highlight-box-grid">
              <div className="h-box">
                <div className="h-icon-svg">
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg"
                    alt="PyTorch"
                  />
                </div>
                <div className="h-title">LLM Fine-Tuning &amp; PyTorch</div>
                <div className="h-desc">
                  Fine-tuning Qwen3-0.6B with PEFT LoRA, constrained label scoring, and custom PyTorch training loops.
                </div>
              </div>

              <div className="h-box">
                <div className="h-icon-svg">
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg"
                    alt="OpenCV"
                  />
                </div>
                <div className="h-title">Computer Vision (LeafScanAI)</div>
                <div className="h-desc">
                  Transfer learning with EfficientNet-B0 reaching 95.47% test accuracy across 19 disease classes.
                </div>
              </div>

              <div className="h-box">
                <div className="h-icon-svg">
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
                    alt="PostgreSQL"
                  />
                </div>
                <div className="h-title">Databases &amp; Evaluation</div>
                <div className="h-desc">
                  MySQL, PostgreSQL, and rigorous evaluation (stratified splits, F1, confidence intervals, and thresholds).
                </div>
              </div>

              <div className="h-box">
                <div className="h-icon-svg">
                  <BookOpen size={30} color="var(--accent-cyan)" />
                </div>
                <div className="h-title">2 Academic Research Papers</div>
                <div className="h-desc">
                  Published in IGI Global covering BCI Assistive Technologies and Culturally Sensitive Generative AI.
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card about-side-card">
            <h3>Candidate Profile</h3>
            <ul className="info-list">
              <li>
                <span className="info-label">Target Roles</span>
                <span className="info-val highlight-val">MLE / Student Researcher</span>
              </li>
              <li>
                <span className="info-label">Core Stack</span>
                <span className="info-val highlight-val">PyTorch · LoRA · Transformers</span>
              </li>
              <li>
                <span className="info-label">Main Project</span>
                <span className="info-val highlight-val">Banking Intent (92.5%)</span>
              </li>
              <li>
                <span className="info-label">CV Project</span>
                <span className="info-val highlight-val">LeafScanAI (95.47%)</span>
              </li>
              <li>
                <span className="info-label">Degree</span>
                <span className="info-val">B.Tech CSE (Graduating 2027)</span>
              </li>
              <li>
                <span className="info-label">CGPA / Latest GPA</span>
                <span className="info-val">~8.0 / 10 · 8.7 / 10</span>
              </li>
              <li>
                <span className="info-label">Institution</span>
                <span className="info-val">GIMT (MAKAUT, WB)</span>
              </li>
              <li>
                <span className="info-label">Location</span>
                <span className="info-val">{PROFILE.location}</span>
              </li>
            </ul>

            <div style={{ marginTop: '1.5rem' }}>
              <a className="btn primary" href="#projects" style={{ width: '100%', justifyContent: 'center' }}>
                Explore Projects →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
