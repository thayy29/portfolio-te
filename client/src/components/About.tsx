import React, { useRef } from 'react';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollVars } from '../hooks/useScrollVars';
import { profile } from '../content/profile';

const BIO =
  'Desenvolvedora frontend apaixonada por criar interfaces que combinam ' +
  'design minimalista com engenharia robusta. Experiência com React, ' +
  'TypeScript e o ecossistema moderno de desenvolvimento web. ' +
  'Produtora musical nas horas vagas.';
const BIO_WORDS = BIO.split(' ');

type Stat = (typeof profile.stats)[number];

/* Numbers count up when they scroll into view; text values show as they are */
function StatValue({ stat }: { stat: Stat }) {
  const counter = useAnimatedCounter('value' in stat ? stat.value : 0, 1400);

  if ('text' in stat) {
    return <span className="about__stat-value about__stat-value--text">{stat.text}</span>;
  }
  return (
    <span ref={counter.ref as React.RefObject<HTMLSpanElement>} className="about__stat-value">
      {counter.count}
      {'suffix' in stat ? stat.suffix : ''}
    </span>
  );
}

export default function About() {
  const ref = useScrollReveal();
  const trackRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  useScrollVars(trackRef);
  useScrollVars(statsRef);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 769;

  return (
    <section id="about" ref={ref} className="rv about">
      {/* The text stays pinned while the words light up with the scroll */}
      <div ref={trackRef} className="about__track">
        <div className="about__sticky container">
          <div className="hw-label" style={{ marginBottom: 32 }}>
            <span className="hw-led" /> Sobre // Bio
          </div>

          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: isMobile ? 28 : 36,
            fontWeight: 700, margin: '0 0 24px',
          }}>
            Sobre mim
          </h2>

          <p className="about__bio">
            {BIO_WORDS.map((word, i) => (
              <span
                key={i}
                className="about__word"
                style={{ '--w': i / BIO_WORDS.length } as React.CSSProperties}
              >
                {word}{' '}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Career numbers, counting up on scroll */}
      <div ref={statsRef} className="section container" style={{ paddingBlockStart: 0 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: 20,
        }}>
          {profile.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="hw-panel about__stat"
              style={{
                padding: 28, textAlign: 'center',
                '--lane': i,
              } as React.CSSProperties}
            >
              <span className="hw-screw" style={{ top: 8, left: 8 }} />
              <span className="hw-screw" style={{ top: 8, right: 8 }} />
              <StatValue stat={stat} />
              <span className="about__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
