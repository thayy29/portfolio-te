import React from 'react';
import { tickerKeywords } from '../content/stack';

export default function Ticker() {
  const text = tickerKeywords.join(' · ');
  const doubled = `${text} · ${text} · `;

  return (
    <div
      style={{
        overflow: 'hidden', whiteSpace: 'nowrap',
        borderTop: '1px solid var(--divider)',
        borderBottom: '1px solid var(--divider)',
        padding: '12px 0',
        fontFamily: "'Space Mono', monospace",
        fontSize: 11, letterSpacing: '0.1em',
        color: 'var(--ticker-c)',
        textTransform: 'uppercase',
      }}
    >
      <div style={{ display: 'inline-block', animation: 'ticker 30s linear infinite' }}>
        {doubled}
      </div>
    </div>
  );
}
