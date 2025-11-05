"use client";
import React from 'react';
import { Settings } from '../lib/settings';

export default function ClockAnalog({ now, settings }: { now: Date; settings: Settings }) {
  const size = Math.max(180, Math.min(520, Math.round(settings.digitalSize * 1.1)));
  const r = size / 2;
  const cx = r, cy = r;

  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const secAngle = (seconds / 60) * 360;
  const minAngle = (minutes / 60) * 360;
  const hourAngle = (hours / 12) * 360;

  function hand(angle: number, length: number, width: number, color: string, cap = 'round') {
    const rad = (Math.PI / 180) * (angle - 90);
    const x = cx + length * Math.cos(rad);
    const y = cy + length * Math.sin(rad);
    return (
      <line x1={cx} y1={cy} x2={x} y2={y} stroke={color} strokeWidth={width} strokeLinecap={cap as any} />
    );
  }

  function numeral(n: number) {
    if (settings.analogNumerals === 'none') return null;
    const angle = (n / 12) * 2 * Math.PI;
    const dist = r - 28;
    const x = cx + dist * Math.sin(angle);
    const y = cy - dist * Math.cos(angle) + 6;
    const label = settings.analogNumerals === 'roman'
      ? ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][n % 12]
      : (n === 12 ? '12' : String(n));
    return (
      <text key={n} x={x} y={y} textAnchor="middle" fontSize={14} fill="var(--text)" opacity={0.75}>
        {label}
      </text>
    );
  }

  const tickColor = 'rgba(255,255,255,0.65)';

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* face */}
      <circle cx={cx} cy={cy} r={r - 4} fill="rgba(0,0,0,0.22)" stroke="rgba(255,255,255,0.12)" />

      {/* ticks */}
      {settings.analogTicks && (
        <g>
          {Array.from({ length: 60 }).map((_, i) => {
            const angle = (i / 60) * 2 * Math.PI;
            const inner = i % 5 === 0 ? r - 18 : r - 12;
            const outer = r - 6;
            const x1 = cx + inner * Math.sin(angle);
            const y1 = cy - inner * Math.cos(angle);
            const x2 = cx + outer * Math.sin(angle);
            const y2 = cy - outer * Math.cos(angle);
            const width = i % 5 === 0 ? 2.6 : 1.2;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={tickColor} strokeWidth={width} />;
          })}
        </g>
      )}

      {/* numerals */}
      {settings.analogNumerals !== 'none' && (
        <g>
          {[12,1,2,3,4,5,6,7,8,9,10,11].map(numeral)}
        </g>
      )}

      {/* hands */}
      {hand(hourAngle, r * 0.46, Math.max(6, settings.analogHandThickness + 2), 'rgba(255,255,255,0.95)')}
      {hand(minAngle, r * 0.64, Math.max(4, settings.analogHandThickness), 'rgba(255,255,255,0.95)')}
      {settings.showSeconds && hand(secAngle, r * 0.70, 2, settings.accentColor, 'round')}

      {/* center cap */}
      <circle cx={cx} cy={cy} r={5} fill={settings.accentColor} />
    </svg>
  );
}
