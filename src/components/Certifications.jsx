import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Info } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  const [activeNoteId, setActiveNoteId] = useState(null);

  const toggleNote = (id) => {
    setActiveNoteId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="certifications"
      className="section"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Award size={14} aria-hidden="true" />
            <span>Certifications &amp; Training</span>
          </span>
          <h2 id="certifications-heading" className="section-title">
            Continuous learning &amp;{' '}
            <span className="gradient-text">credentials</span>
          </h2>
          <p className="section-subtitle">
            Industry training programs, internships, and coursework across Data Science, AI, Business Intelligence, and Software Testing.
          </p>
        </div>

        <div className="certs__grid">
          {CERTIFICATIONS.map((cert, idx) => {
            const hasUrl = Boolean(cert.credentialUrl && cert.credentialUrl.trim());
            const showingNote = activeNoteId === cert.id;

            return (
              <motion.article
                key={cert.id}
                className="glass-card cert-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <div className="cert-card__head">
                  <div className="cert-card__icon" aria-hidden="true">
                    <Award size={18} />
                  </div>
                  <span className="cert-card__category">{cert.category}</span>
                </div>

                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>
                <p className="cert-card__desc">{cert.description}</p>

                <div className="cert-card__footer">
                  {hasUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ width: '100%' }}
                    >
                      <span>View Credential</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ width: '100%' }}
                      onClick={() => toggleNote(cert.id)}
                      aria-expanded={showingNote}
                    >
                      <span>Credential Link</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>

                {showingNote && !hasUrl && (
                  <p className="cert-card__note" role="status">
                    <Info
                      size={13}
                      aria-hidden="true"
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                    />
                    Editable placeholder: set <code>credentialUrl</code> in{' '}
                    <code>src/data/portfolioData.js</code>.
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
