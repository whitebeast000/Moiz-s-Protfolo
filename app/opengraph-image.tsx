import { ImageResponse } from 'next/og';
import { profile, projects } from '@/content/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${profile.name}, ${profile.title}`;

export default function OG() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#2438e0', color: '#fff' }}>
      <div style={{ fontSize: 40 }}>{profile.title}</div>
      <div style={{ fontSize: 120 }}>{profile.name}</div>
      <div style={{ fontSize: 40, color: '#ffc53d' }}>{projects.map(p => p.name).join('   ')}</div>
    </div>, size);
}
