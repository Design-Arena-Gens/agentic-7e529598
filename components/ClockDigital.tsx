"use client";
import React from 'react';
import { Settings } from '../lib/settings';

function formatTime(date: Date, format: '12h' | '24h', showSeconds: boolean) {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  let suffix = '';
  if (format === '12h') {
    suffix = hours >= 12 ? ' PM' : ' AM';
    hours = hours % 12 || 12;
  }
  const mm = minutes.toString().padStart(2, '0');
  const ss = seconds.toString().padStart(2, '0');
  const base = `${hours.toString().padStart(2, '0')}:${mm}`;
  return showSeconds ? base + `:${ss}` + suffix : base + suffix;
}

function formatDate(date: Date, showWeekday: boolean) {
  const opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: '2-digit' };
  const base = date.toLocaleDateString(undefined, opts);
  if (!showWeekday) return base;
  const wd = date.toLocaleDateString(undefined, { weekday: 'long' });
  return `${wd}, ${base}`;
}

export default function ClockDigital({ now, settings }: { now: Date; settings: Settings }) {
  const fontClass =
    settings.digitalFont === 'inter' ? 'font-inter' :
    settings.digitalFont === 'bebas' ? 'font-bebas' :
    settings.digitalFont === 'orbitron' ? 'font-orbitron' : 'font-outfit';

  return (
    <div style={{ textAlign: 'center' }}>
      <div
        className={fontClass}
        style={{
          fontSize: settings.digitalSize,
          fontWeight: settings.digitalWeight as any,
          letterSpacing: settings.digitalLetterSpacing,
          lineHeight: 1,
          textShadow: settings.glow ? `0 0 30px ${settings.glowColor}` : 'none',
          color: settings.accentColor,
        }}
      >
        {formatTime(now, settings.timeFormat, settings.showSeconds)}
      </div>
      {(settings.showDate || settings.showWeekday) && (
        <div style={{ marginTop: 8, color: 'var(--muted)', fontSize: 16 }}>
          {formatDate(now, settings.showWeekday)}
        </div>
      )}
    </div>
  );
}
