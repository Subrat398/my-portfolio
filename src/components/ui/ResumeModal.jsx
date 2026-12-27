import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
        <div className="modal-panel__header">
          <div className="modal-panel__title-group">
            <FileText size={18} aria-hidden="true" />
            <h2 id="resume-modal-title" className="modal-panel__title">
              Resume — {PERSONAL_INFO.name}
            </h2>
          </div>

          <div className="modal-panel__actions">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFileName}
              className="btn btn-primary btn-sm"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Open Tab</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="modal-panel__close"
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-panel__body">
          <object
            data={`${PERSONAL_INFO.resumeUrl}#view=FitH`}
            type="application/pdf"
            className="modal-panel__pdf"
            aria-label="Subrat Pradhan Resume PDF Preview"
          >
            <div className="modal-panel__fallback">
              <p>
                Inline PDF preview is not supported in this browser view. You can open or download the resume directly below.
              </p>
              <div className="modal-panel__fallback-actions">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFileName}
                  className="btn btn-primary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download {PERSONAL_INFO.resumeFileName}</span>
                </a>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>Open PDF in New Tab</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
