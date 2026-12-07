import React, { useState } from 'react';
import { profile } from '../content/profile';
import { ui } from '../content/ui';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollVars } from '../hooks/useScrollVars';
import Globe from './Globe';

/* Each block leaves the screen at its own speed: --depth is its travel in vh */
const depth = (value: number) => ({ '--depth': value } as React.CSSProperties);

export default function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const displayName = profile.name;
  const initial = displayName.trim().charAt(0).toUpperCase();
  const revealRef = useScrollReveal();
  useScrollVars(revealRef);

  return (
    <section id="hero" ref={revealRef} className="rv hero container">
      <div className="hero__content">
        {/* Avatar with XP ring */}
        <div className="hero__avatar-tilt">
          <div className="hero__avatar">
            <svg
              viewBox="0 0 140 140"
              style={{
                position: 'absolute', inset: -5,
                width: 'calc(100% + 10px)', height: 'calc(100% + 10px)',
                animation: 'xp-glow 3s ease-in-out infinite',
              }}
            >
              <circle cx="70" cy="70" r="67" fill="none" stroke="var(--divider)" strokeWidth="3" />
              <circle
                cx="70" cy="70" r="67" fill="none" stroke="var(--accent)"
                strokeWidth="3" strokeDasharray={`${0.75 * 2 * Math.PI * 67} ${2 * Math.PI * 67}`}
                strokeLinecap="round"
                transform="rotate(-90 70 70)"
              />
            </svg>
            {avatarFailed ? (
              <div className="hero__avatar-fallback" role="img" aria-label={displayName}>
                {initial}
              </div>
            ) : (
              <img
                src={profile.avatarUrl}
                alt={displayName}
                onError={() => setAvatarFailed(true)}
                style={{
                  width: '100%', height: '100%',
                  borderRadius: '50%', objectFit: 'cover',
                  border: '3px solid var(--card)',
                }}
              />
            )}
          </div>
        </div>

        {/* Headline */}
        <div className="hero__layer" style={{ ...depth(22), width: '100%' }}>
          <div className="hw-label" style={{ marginBottom: 12 }}>
            <span className="hw-led" /> {ui.hero.label}
          </div>
          <h1 className="hero__headline">
            {profile.headline.map((line) => (
              <span key={line} className="hero__headline-line">{line}</span>
            ))}
          </h1>
          <p className="hero__role">{profile.intro}</p>
        </div>

        {/* CTAs */}
        <div className="hero__layer" style={{ ...depth(12), display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href="#projects" className="btn-primary">
            {ui.hero.viewProjects}
          </a>
          <a href={profile.resumeUrl} className="btn-ghost" download="Thayana-Classo-CV.pdf">
            {ui.hero.downloadResume}
          </a>
        </div>

        {/* Badges */}
        <div className="hero__layer" style={{ ...depth(6), display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge">React · React Native</span>
          <span className="badge">
            {profile.location}
          </span>
        </div>
      </div>

      <div className="hero__globe">
        <Globe />
      </div>
    </section>
  );
}
