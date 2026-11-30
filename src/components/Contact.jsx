import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Info,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validatedDraft, setValidatedDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedDraft(null);
      return;
    }

    setErrors({});
    setValidatedDraft({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    });
  };

  const buildMailtoHref = () => {
    if (!validatedDraft) return `mailto:${SOCIAL_LINKS.email}`;
    const subject = encodeURIComponent(validatedDraft.subject);
    const body = encodeURIComponent(
      `Hi Subrat,\n\n${validatedDraft.message}\n\n---\nFrom: ${validatedDraft.name} (${validatedDraft.email})`
    );
    return `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    if (!validatedDraft || !navigator.clipboard) return;
    const text = `To: ${SOCIAL_LINKS.email}\nFrom: ${validatedDraft.name} <${validatedDraft.email}>\nSubject: ${validatedDraft.subject}\n\n${validatedDraft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: SOCIAL_LINKS.email,
      href: `mailto:${SOCIAL_LINKS.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      value: SOCIAL_LINKS.phone,
      href: `tel:${SOCIAL_LINKS.phone.replace(/[^+\d]/g, '')}`,
      icon: Phone,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/subrat-pradhan-543728362',
      href: SOCIAL_LINKS.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/subratpradhan',
      href: SOCIAL_LINKS.github,
      icon: Github,
      external: true,
    },
    {
      label: 'Portfolio',
      value: 'subrat398.github.io/portfolio',
      href: SOCIAL_LINKS.portfolio,
      icon: Globe,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Mail size={14} aria-hidden="true" />
            <span>Contact</span>
          </span>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s connect &amp;{' '}
            <span className="gradient-text">build together</span>
          </h2>
          <p className="section-subtitle">
            Reach out for Python developer roles, data analytics opportunities, ML collaborations, or general inquiries.
          </p>
        </div>

        <div className="contact__grid">
          <motion.div
            className="glass-card contact__info"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38 }}
          >
            <div>
              <h3 className="contact__info-title">Direct Channels</h3>
              <p className="contact__info-sub" style={{ marginTop: 8 }}>
                Feel free to email, call, or connect through LinkedIn and GitHub.
              </p>
            </div>

            <div className="contact__links">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="contact-link-card"
                  >
                    <div className="contact-link-card__icon" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <div className="contact-link-card__body">
                      <span className="contact-link-card__label">{item.label}</span>
                      <span className="contact-link-card__value">{item.value}</span>
                    </div>
                    <ExternalLink
                      size={15}
                      aria-hidden="true"
                      style={{ color: 'var(--text-muted)', flexShrink: 0 }}
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="glass-card contact-form-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, delay: 0.06 }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    required
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    required
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Opportunity, project collaboration, or inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                  required
                />
                {errors.subject && (
                  <span id="error-subject" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a little about the role, project, or question..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                  required
                />
                {errors.message && (
                  <span id="error-message" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-primary contact-form__submit">
                <Send size={16} aria-hidden="true" />
                <span>Validate &amp; Prepare Message</span>
              </button>

              {validatedDraft && (
                <div className="form-feedback" role="status" aria-live="polite">
                  <div className="form-feedback__title">
                    <Info size={16} aria-hidden="true" />
                    <span>Message validated — ready to send via your email app</span>
                  </div>
                  <p className="form-feedback__text">
                    This portfolio is a static frontend without a backend mail server, so your message has not been sent automatically. Use your email client or copy the formatted message below.
                  </p>
                  <div className="form-feedback__actions">
                    <a href={buildMailtoHref()} className="btn btn-primary btn-sm">
                      <Mail size={14} aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="btn btn-secondary btn-sm"
                    >
                      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
