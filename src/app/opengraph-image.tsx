import { ImageResponse } from 'next/og'
import profile from '@/data/profile.json'

export const alt = 'Jacky Lo | Software Engineer'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: 'linear-gradient(135deg, #006284 0%, #004a66 45%, #003548 100%)',
        padding: 72,
        fontFamily: 'ui-monospace, monospace',
      }}
    >
      <div
        style={{
          height: 8,
          width: '100%',
          background: 'linear-gradient(90deg, #006284, #99dcff, #f1f1e6)',
          borderRadius: 999,
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 72, fontWeight: 700, color: '#f1f1e6', lineHeight: 1.1 }}>{profile.name}</div>
        <div style={{ fontSize: 32, color: '#99dcff', maxWidth: 900, lineHeight: 1.35 }}>{profile.title}</div>
        <div style={{ fontSize: 28, color: '#ed982a', fontWeight: 600 }}>{profile.location}</div>
      </div>
      <div style={{ fontSize: 24, color: '#99dcff', opacity: 0.9 }}>jackylo.dev</div>
    </div>,
    { ...size },
  )
}
