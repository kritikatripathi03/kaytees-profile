import { useState } from 'react';
import type { FormEvent } from 'react';
import { PixelButton } from '../ui/PixelButton.tsx';

const rawBaseUrl = import.meta.env.VITE_API_URL as string | undefined;
const API_BASE_URL = rawBaseUrl ? rawBaseUrl.replace(/\/+$/, '') : '';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ApiErrorPayload {
  message?: string;
  fieldErrors?: FieldErrors;
}

function validateClient(name: string, email: string, message: string): FieldErrors {
  const errors: FieldErrors = {};

  if (name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailTrimmed = email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.trim().length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return errors;
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const clientErrors = validateClient(name, email, message);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus('error');
      setFeedback('Please fix the highlighted fields before sending.');
      return;
    }

    setFieldErrors({});
    setFeedback('');

    if (!API_BASE_URL) {
      setStatus('error');
      setFeedback(
        'Contact API URL is not configured yet (set VITE_API_URL). Please email kritika.tripathi03@gmail.com directly.',
      );
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const payload = (await response.json()) as ApiErrorPayload;

      if (!response.ok) {
        setStatus('error');
        setFieldErrors(payload.fieldErrors ?? {});
        setFeedback(
          payload.message ??
            'Could not send your message right now. Please email kritika.tripathi03@gmail.com directly.',
        );
        return;
      }

      setStatus('success');
      setFeedback(payload.message ?? 'Thanks for reaching out! Your message has been received.');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to reach the server right now. Please email kritika.tripathi03@gmail.com directly.',
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="space-y-1.5">
        <label
          htmlFor="contact-name"
          className="font-pixel text-[0.65rem] text-[var(--text-primary)] block"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={`pixel-input ${fieldErrors.name ? 'pixel-input-error' : ''}`}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
        />
        {fieldErrors.name ? (
          <p id="contact-name-error" className="text-xs text-[var(--status-danger)]">
            {fieldErrors.name}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-email"
          className="font-pixel text-[0.65rem] text-[var(--text-primary)] block"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={`pixel-input ${fieldErrors.email ? 'pixel-input-error' : ''}`}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
        />
        {fieldErrors.email ? (
          <p id="contact-email-error" className="text-xs text-[var(--status-danger)]">
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="font-pixel text-[0.65rem] text-[var(--text-primary)]"
          >
            Message
          </label>
          <span className="text-[0.7rem] text-[var(--text-muted)]">{message.length}/2000</span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a short note..."
          className={`pixel-input resize-y ${fieldErrors.message ? 'pixel-input-error' : ''}`}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
        />
        {fieldErrors.message ? (
          <p id="contact-message-error" className="text-xs text-[var(--status-danger)]">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div className="pt-1 flex flex-wrap items-center gap-3">
        <PixelButton type="submit" variant="primary" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending...' : 'Send Message'}
        </PixelButton>
      </div>

      {status === 'success' ? (
        <p role="status" className="text-sm font-medium text-[var(--status-live)]">
          {feedback}
        </p>
      ) : null}

      {status === 'error' && feedback ? (
        <p role="alert" className="text-sm font-medium text-[var(--status-danger)]">
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
