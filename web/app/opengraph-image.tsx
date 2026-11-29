import { ImageResponse } from 'next/og';

export const alt = 'KBR Real Estate Group';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Link-preview image used when kbrre.com is shared by email, text, or social. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#0A0A0C',
          color: '#FFFFFF',
        }}
      >
        <div style={{ width: 64, height: 3, background: '#C5A880' }} />
        <div style={{ marginTop: 32, fontSize: 30, letterSpacing: 8, color: '#C5A880', fontWeight: 700 }}>
          KBR REAL ESTATE GROUP
        </div>
        <div style={{ marginTop: 24, fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
          From the Ground Up.
        </div>
        <div style={{ marginTop: 28, fontSize: 30, color: 'rgba(255,255,255,0.75)', maxWidth: 900 }}>
          Commercial and residential real estate in Northwest Arkansas, Oklahoma, and New Jersey.
        </div>
      </div>
    ),
    size,
  );
}
