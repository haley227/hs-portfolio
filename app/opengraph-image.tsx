import { ImageResponse } from 'next/og';
import { hero, site } from './content';

export const alt = `${site.name}, ${hero.eyebrow}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#f7f5f0',
          color: '#1a1a18',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, letterSpacing: 4, textTransform: 'uppercase', color: '#5c5a55' }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#b4472b' }} />
          {hero.eyebrow}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 132, letterSpacing: -4, lineHeight: 1 }}>{site.name}</div>
          <div style={{ marginTop: 32, fontSize: 34, color: '#5c5a55', maxWidth: 940 }}>
            Localization automation · Agentic architecture · Marketing workflow automation · Personalization · Experimentation
          </div>
        </div>
      </div>
    ),
    size,
  );
}
