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
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_CONTENT, PERSONAL_INFO, SOCIAL_LINKS } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot spam guard
};

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';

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
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | draft | error
  const [statusMessage, setStatusMessage] = useState('');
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

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silent drop if automated bot fills hidden honeypot field
    if (formData.website.trim()) {
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      setValidatedDraft(null);
      return;
    }

    const cleanPayload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    setErrors({});
    setStatus('submitting');
    setStatusMessage('');

    if (FORMSPREE_ENDPOINT) {
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(cleanPayload),
        });

        if (response.ok) {
          setStatus('sent');
          setStatusMessage('Your message was delivered successfully.');
          setFormData(INITIAL_FORM);
          setValidatedDraft(null);
          return;
        }
        setStatus('error');
        setStatusMessage(
          'Unable to submit via the form endpoint. Please send via your email client below.'
        );
        setValidatedDraft(cleanPayload);
      } catch {
        setStatus('error');
        setStatusMessage(
          'Network error while sending. Please use your email app or copy the formatted message below.'
        );
        setValidatedDraft(cleanPayload);
      }
      return;
    }

    setValidatedDraft(cleanPayload);
    setStatus('draft');
    setStatusMessage(
      'No third-party email service is configured. Your message is validated and ready to send via your email app or clipboard.'
    );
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
      window.setTimeout(() => setCopied(false), 2400);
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
      label: 'LinkedIn',
      value: 'linkedin.com/in/subrat-pradhan-543728362',
      href: SOCIAL_LINKS.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/Subrat398',
      href: SOCIAL_LINKS.github,
      icon: Github,
      external: true,
    },
    {
      label: 'Website',
      value: 'www.subratpradhan.com',
      href: SOCIAL_LINKS.portfolio,
      icon: Globe,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeading
          eyebrowIcon={Mail}
          eyebrow="Contact"
          title={CONTACT_CONTENT.heading}
          subtitle={CONTACT_CONTENT.description}
          headingId="contact-heading"
        />

        <div className="contact__grid">
          <motion.div
            className="glass-card contact__info"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
          >
            <div>
              <h3 className="contact__info-title">Direct Channels</h3>
              <p className="contact__location">
                <MapPin size={15} aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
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
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05 }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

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
                  placeholder="Role opportunity, collaboration, or inquiry"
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
                  placeholder="Share details about the opportunity or question..."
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

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn btn-primary contact-form__submit"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    <span>{FORMSPREE_ENDPOINT ? 'Send Message' : 'Prepare Email Message'}</span>
                  </>
                )}
              </button>

              {status === 'sent' && (
                <div className="form-feedback form-feedback--success" role="status" aria-live="polite">
                  <div className="form-feedback__title">
                    <Check size={16} aria-hidden="true" />
                    <span>Message sent</span>
                  </div>
                  <p className="form-feedback__text">{statusMessage}</p>
                </div>
              )}

              {(status === 'draft' || status === 'error') && validatedDraft && (
                <div
                  className={`form-feedback ${
                    status === 'error' ? 'form-feedback--error' : ''
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="form-feedback__title">
                    <Info size={16} aria-hidden="true" />
                    <span>
                      {status === 'error'
                        ? 'Direct email fallback ready'
                        : 'Message validated — send via email'}
                    </span>
                  </div>
                  <p className="form-feedback__text">{statusMessage}</p>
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
