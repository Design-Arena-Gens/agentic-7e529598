"use client";
import React from 'react';
import { Settings, defaultSettings } from '../lib/settings';
import { decodeSettingsFromUrl, encodeSettingsToUrl } from '../lib/url';
import ClockDigital from '../components/ClockDigital';
import ClockAnalog from '../components/ClockAnalog';
import SettingsPanel from '../components/SettingsPanel';
import { toPng } from 'html-to-image';

export default function Page() {
  const [settings, setSettings] = React.useState<Settings>(() => {
    const fromUrl = decodeSettingsFromUrl();
    if (fromUrl) return fromUrl;
    if (typeof window !== 'undefined') {
      const raw = window.localStorage.getItem('opc.settings');
      if (raw) {
        try { return { ...defaultSettings, ...JSON.parse(raw) } as Settings; } catch {}
      }
    }
    return defaultSettings;
  });

  const [now, setNow] = React.useState<Date>(new Date());

  React.useEffect(() => {
    const intervalMs = settings.showSeconds ? 250 : 1000;
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [settings.showSeconds]);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('opc.settings', JSON.stringify(settings));
    const url = encodeSettingsToUrl(settings);
    window.history.replaceState(null, '', url);
    document.documentElement.style.setProperty('--accent', settings.accentColor);
  }, [settings]);

  const widgetScale = settings.scale / 100;

  async function exportPng() {
    const node = document.getElementById('widget-root');
    if (!node) return;
    const dataUrl = await toPng(node, { pixelRatio: 3, cacheBust: true, backgroundColor: 'transparent' });
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `oneplus-clock-${Date.now()}.png`;
    link.click();
  }

  return (
    <div className="container">
      <div className="panel">
        <div className="header">
          <div>
            <div className="title">OnePlus Clock Widget</div>
            <div className="small">Extreme customization ? export, share, embed</div>
          </div>
          <div className="row">
            <button className="button secondary" onClick={() => setSettings(defaultSettings)}>Reset</button>
            <button className="button" onClick={exportPng}>Export PNG</button>
          </div>
        </div>
        <div className="content">
          <SettingsPanel settings={settings} onChange={setSettings} />
        </div>
      </div>

      <div className="panel stage">
        <div
          className="widget-wrap"
          style={{ transform: `scale(${widgetScale})` }}
        >
          <div
            id="widget-root"
            className={`widget-container ${settings.glow ? 'widget-glow' : ''}`}
            style={{
              // dynamic CSS vars for padding / radius / colors
              ['--widget-padding' as any]: `${settings.padding}px`,
              ['--widget-radius' as any]: `${settings.radius}px`,
              ['--widget-glow' as any]: settings.glowColor,
              ['--widget-shadow' as any]: settings.shadow ? `0 30px 120px ${settings.shadowColor}` : 'none',
              ['--widget-bg' as any]: settings.backgroundStyle === 'solid'
                ? settings.backgroundColor
                : `linear-gradient(${settings.gradientAngle}deg, ${settings.gradientFrom}, ${settings.gradientTo})`,
              ['--widget-border' as any]: settings.border ? settings.borderColor : 'transparent',
            }}
          >
            {settings.mode === 'digital' && (
              <ClockDigital now={now} settings={settings} />
            )}
            {settings.mode === 'analog' && (
              <ClockAnalog now={now} settings={settings} />
            )}
            {settings.mode === 'mixed' && (
              <div style={{ display: 'grid', gap: 12 }}>
                <ClockDigital now={now} settings={settings} />
                <ClockAnalog now={now} settings={settings} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
