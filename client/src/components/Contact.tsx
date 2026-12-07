import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollVars } from '../hooks/useScrollVars';
import { profile } from '../content/profile';

const FIELDS = [
  { name: 'name', label: 'Seu nome', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Seu e-mail', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Conte sobre a ideia', type: 'textarea' },
];

const SOCIALS = [
  { href: 'https://github.com/thayy29', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/thaysoares/', label: 'LinkedIn' },
  { href: 'https://soundcloud.com/classocls', label: 'SoundCloud' },
];

const CONTACT_EMAIL = 'thayana.cs@gmail.com';
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;
const FORM_ENDPOINT = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : null;

type Status = 'idle' | 'sending' | 'sent' | 'error';

const SUBMIT_LABEL: Record<Status, string> = {
  idle: '▸ Enviar mensagem',
  sending: 'Enviando…',
  sent: '✓ Mensagem enviada',
  error: '▸ Tentar de novo',
};

export default function Contact() {
  const ref = useScrollReveal();
  useScrollVars(ref);
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;

    // No Formspree id configured (local dev, forks): hand the message to the visitor's mail app
    if (!FORM_ENDPOINT) {
      const data = new FormData(form);
      const subject = `Contato pelo portfólio — ${data.get('name')}`;
      const body = `${data.get('message')}\n\n${data.get('name')} · ${data.get('email')}`;
      window.location.href =
        `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" ref={ref} className="rv section">
      <div className="container contact__inner">
        <div className="hw-label" style={{ marginBottom: 32 }}>
          <span className="hw-led" /> Contato // Mensagem
        </div>

        <div className="contact__grid">
          <div className="contact__intro">
            <h2 className="contact__headline">
              <span>Quer conversar?</span>
              <span>Minha caixa de entrada</span>
              <span className="contact__headline-accent">está aberta.</span>
            </h2>

            <div className="contact__reach">
              <a href={`mailto:${CONTACT_EMAIL}`} className="contact__email">
                {CONTACT_EMAIL}
              </a>

              <div className="contact__socials">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-dark"
                  >
                    {social.label} ↗
                  </a>
                ))}
                <a href={profile.resumeUrl} className="social-dark" download="Thayana-Classo-CV.pdf">
                  CV (PDF) ↓
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="hw-panel contact__form">
            <span className="hw-screw" style={{ top: 10, left: 10 }} />
            <span className="hw-screw" style={{ top: 10, right: 10 }} />

            {FIELDS.map((field, i) => (
              <label key={field.name} className="field">
                <span className="field__index" aria-hidden="true">0{i + 1}</span>
                {field.type === 'textarea' ? (
                  <textarea name={field.name} rows={4} required placeholder=" " className="field__input" />
                ) : (
                  <input
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    required
                    placeholder=" "
                    className="field__input"
                  />
                )}
                <span className="field__label">{field.label}</span>
              </label>
            ))}

            {/* Honeypot: invisible to people, bots fill it and Formspree drops the submission */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="contact__honeypot"
            />

            <button
              type="submit"
              className="btn-primary contact__submit"
              disabled={status === 'sending'}
            >
              {SUBMIT_LABEL[status]}
            </button>

            <p className="contact__status" role="status" aria-live="polite">
              {status === 'sent' && 'Recebi sua mensagem e respondo em breve.'}
              {status === 'error' && (
                <>
                  Não consegui enviar agora. Escreva direto para{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
