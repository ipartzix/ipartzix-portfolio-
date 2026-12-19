import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const SKILL_TABS = [
  { id: 'all', label: 'All Stack' },
  { id: 'aiml', label: 'Deep Learning & LLMs' },
  { id: 'languages', label: 'Languages' },
  { id: 'cs', label: 'Core CS & ML Systems' },
  { id: 'tools', label: 'Databases & Tools' },
];

export default function Skills() {
  const [filter, setFilter] = useState('all');

  const visibleCategories =
    filter === 'all' ? SKILL_CATEGORIES : SKILL_CATEGORIES.filter((c) => c.id === filter);

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <div className="section-header">
          <div className="section-eyebrow">Capabilities</div>
          <h2>
            Technical <span className="gradient-text">MLE Stack</span>
          </h2>
          <p className="section-subtitle">
            Proficiency across PyTorch, Hugging Face (Transformers &amp; LoRA), computer vision, databases, and core CS fundamentals.
          </p>
        </div>

        <div className="filter-tabs" role="tablist">
          {SKILL_TABS.map((tab) => (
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

        <div className="skills-grid">
          {visibleCategories.map((cat) => (
            <div key={cat.id} className="glass-card skill-category-card">
              <h3 className="category-title">{cat.title}</h3>

              {cat.type === 'icons' ? (
                <div className="tech-icon-grid">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className={`tech-card ${item.star ? 'featured-tech' : ''}`}
                      title={item.name}
                    >
                      <img src={item.icon} alt={`${item.name} Logo`} />
                      <span>{item.name}</span>
                      {item.star && <span className="tech-star">{item.star}</span>}
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="cs-topics-list">
                  {cat.items.map((topic) => (
                    <li key={topic} className="cs-topic-item">
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
