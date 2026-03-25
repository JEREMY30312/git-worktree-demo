import { useState } from 'react';
import { faqData, faqCategories } from '../data/faq';
import '../styles/faq.css';

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const filteredFaqs = activeCategory === 'all' 
    ? faqData 
    : faqData.filter(faq => faq.category === activeCategory);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        {/* Section Header */}
        <div className="faq-header">
          <h2 className="faq-title">常见问答</h2>
          <p className="faq-subtitle">
            了解更多关于 Git Worktree 开发工作流和项目主题的信息
          </p>
        </div>

        {/* Category Filter */}
        <div className="faq-categories">
          {faqCategories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category.id);
                setExpandedId(null);
              }}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="faq-items">
          {filteredFaqs.map((faq) => (
            <div
              key={faq.id}
              className={`faq-item ${expandedId === faq.id ? 'expanded' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleExpand(faq.id)}
              >
                <span className="faq-question-text">{faq.question}</span>
                <span className="faq-icon">
                  {expandedId === faq.id ? '−' : '+'}
                </span>
              </button>
              
              {expandedId === faq.id && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredFaqs.length === 0 && (
          <div className="faq-empty">
            <p>此分类暂无问答</p>
          </div>
        )}

        {/* CTA */}
        <div className="faq-cta">
          <p>还有其他疑问？</p>
          <a href="#contact" className="faq-contact-btn">
            联系我们
          </a>
        </div>
      </div>
    </section>
  );
}
