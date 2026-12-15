import { useEffect, type ReactNode } from 'react';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useLang } from '../i18n/LanguageContext';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible dialog: role="dialog", aria-modal, focus trap, ESC to close,
 * click-outside to close, focus restored on unmount.
 */
export function Modal({ open, onClose, labelledBy, children, className }: ModalProps) {
  const { t } = useLang();
  const trapRef = useFocusTrap<HTMLDivElement>(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={trapRef}
        className={`modal-card ${className ?? ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
      >
        <button type="button" className="btn3d btn3d--small modal-close" onClick={onClose} aria-label={t('close')}>
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
