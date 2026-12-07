import React from 'react';
import Logo from './Logo';
import { ui } from '../content/ui';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="container"
      style={{
        position: 'relative', zIndex: 1,
        paddingBlock: 40,
        display: 'flex', flexDirection: 'column',
        alignItems: 'flex-start', gap: 16,
        borderTop: '1px solid var(--footer-line)',
      }}
    >
      <Logo />
      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 10, letterSpacing: '0.12em',
          textTransform: 'uppercase', opacity: 0.3,
        }}
      >
        © {year} Thayana · {ui.footer.madeWith}
      </span>
    </footer>
  );
}
