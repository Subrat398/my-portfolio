import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrowIcon={Award}
          eyebrow="Certifications"
          title="Completed courses &"
          accent="programs"
          headingId="certifications-heading"
        />

        <div className="certs__grid">
          {CERTIFICATIONS.map((cert, idx) => {
            const verifiedHref =
              cert.credentialUrl?.trim() || cert.certificateFile?.trim() || '';

            return (
              <motion.article
                key={cert.id}
                className="glass-card cert-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
              >
                <div className="cert-card__head">
                  <div className="cert-card__icon" aria-hidden="true">
                    <Award size={18} />
                  </div>
                  <span className="cert-card__category">{cert.category}</span>
                </div>

                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>

                {verifiedHref && (
                  <div className="cert-card__footer">
                    <a
                      href={verifiedHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ width: '100%' }}
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
