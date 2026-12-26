import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import './globals.css';
import { profile } from '@/content/site';
import { siteUrl } from '@/lib/url';
import Nav from '@/components/Nav';

const title = `${profile.name} | React Native and React developer`;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.intro,
  openGraph: { title, description: profile.intro, type: 'website', siteName: profile.name },
  twitter: { card: 'summary_large_image' },
};

export default function Layout({ children }: { children: ReactNode }) {
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.title, url: siteUrl, sameAs: [profile.github, profile.linkedin] };
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav name={profile.name} />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
